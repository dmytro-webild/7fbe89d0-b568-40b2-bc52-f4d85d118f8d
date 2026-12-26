"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { useLenis } from "lenis/react";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { frameBudget } from "@/components/kit/frameBudget";
import { localModelSrc } from "@/components/kit/localModelSrc";
import { useWebildHold } from "@/components/kit/webildReady";
import { createRenderer, releaseRenderer } from "@/components/kit/webgl";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import NickhoOdometer from "@/components/kit/NickhoOdometer";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };
type Stat = { value: string; label: string };
type TrainingBanner = { text: string; ctaText: string; href: string };

export type LaptopScrollProps = {
  title: string;
  description?: string;
  brand?: string;
  stats?: Stat[];
  primaryButton?: Button;
  secondaryButton?: Button;
  trainingBanner?: TrainingBanner;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
} & ({ imageSrc: string; videoSrc?: never } | { videoSrc: string; imageSrc?: never });

const MODEL = "https://storage.googleapis.com/webild/default/models/laptop-macbook/model.3f5c76cc8d91.glb";
const HINGE = new THREE.Vector3(0, -0.3085, -0.2155);
const DISPLAY = { x: 0, y: 0.0274, z: -0.3525, width: 0.969, height: 0.6232, lean: 0.3485 };
const FIRST_LID_NODE = 99;
const HIDDEN_NODES = ["Object_107", "Object_109", "Object_113", "Object_115", "Object_123"];
const LOGO_NODE = "Object_125";
const KEYS_NODE = "Object_84";
const KEY_PLATE_NODE = "Object_34";
const VIEW_TILT = 0.49;
const OPEN_ANGLE = DISPLAY.lean - VIEW_TILT;
const CLOSED_ANGLE = Math.PI / 2 + DISPLAY.lean;
const DISTANCE = 3.4;
const OPEN_AT = 0.7;
const SCREEN_RATIO = DISPLAY.width / DISPLAY.height;
const CORNER = 0.012;
const CROP_Y = 0.28;

const expoOut = [0.16, 1, 0.3, 1] as const;
const power3Out = [0.215, 0.61, 0.355, 1] as const;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

const roundedScreen = () => {
  const w = DISPLAY.width / 2;
  const h = DISPLAY.height / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-w + CORNER, -h);
  shape.lineTo(w - CORNER, -h);
  shape.quadraticCurveTo(w, -h, w, -h + CORNER);
  shape.lineTo(w, h - CORNER);
  shape.quadraticCurveTo(w, h, w - CORNER, h);
  shape.lineTo(-w + CORNER, h);
  shape.quadraticCurveTo(-w, h, -w, h - CORNER);
  shape.lineTo(-w, -h + CORNER);
  shape.quadraticCurveTo(-w, -h, -w + CORNER, -h);
  const geometry = new THREE.ShapeGeometry(shape, 8);
  const uv = geometry.attributes.uv;
  const position = geometry.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, position.getX(i) / DISPLAY.width + 0.5, position.getY(i) / DISPLAY.height + 0.5);
  return geometry;
};

const studioLight = (renderer: THREE.WebGLRenderer) => {
  const studio = new THREE.Scene();
  studio.background = new THREE.Color(0.46, 0.47, 0.49);
  const panel = new THREE.PlaneGeometry(1, 1);
  const materials: THREE.MeshBasicMaterial[] = [];
  const add = (light: number, position: [number, number, number], width: number, height: number) => {
    const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(light, light, light * 1.02), side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(panel, material);
    mesh.position.set(...position);
    mesh.scale.set(width, height, 1);
    mesh.lookAt(0, 0, 0);
    materials.push(material);
    studio.add(mesh);
  };
  add(2.9, [-3, 5.4, -3.4], 3.4, 4.4);
  add(0.75, [2.2, 5.8, -3.8], 4, 4);
  add(3, [-6, 2, 2], 2, 6);
  add(2.4, [6, 2, 2], 2, 6);
  add(1.8, [0, 4.4, 6], 9, 1.6);
  add(0.28, [0, 0.4, 8], 12, 2);
  add(0.12, [0, -6, 0], 14, 8);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(studio, 0.03);
  pmrem.dispose();
  panel.dispose();
  materials.forEach((material) => material.dispose());
  return target;
};

const softShadow = () => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.shadowOffsetX = 512;
    ctx.shadowColor = "rgba(0,0,0,0.45)";
    ctx.shadowBlur = 40;
    ctx.fillRect(52 - 512, 60, 152, 140);
    ctx.shadowColor = "rgba(0,0,0,0.8)";
    ctx.shadowBlur = 14;
    ctx.fillRect(46 - 512, 48, 164, 160);
  }
  return new THREE.CanvasTexture(canvas);
};

const LaptopScroll = ({
  title,
  description,
  brand = "Tala Millán",
  stats = [],
  primaryButton,
  secondaryButton,
  trainingBanner,
  imageSrc,
  videoSrc,
  imageAlt = "",
  ariaLabel,
  className,
}: LaptopScrollProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const ready = useWebildHold(canvasRef);
  const reduceMotion = Boolean(useReducedMotion());
  const lenis = useLenis();

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const intro = introRef.current;
    const glow = glowRef.current;
    const canvas = canvasRef.current;
    const screen = screenRef.current;
    if (!track || !stage || !intro || !canvas || !screen) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const media = screen.firstElementChild as HTMLImageElement | HTMLVideoElement;
    const video = media instanceof HTMLVideoElement ? media : null;
    if (reduce) video?.pause();

    let renderer: THREE.WebGLRenderer | null = createRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
    if (!renderer) ready();

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.5, 12);
    const world = new THREE.Group();
    const body = new THREE.Group();
    const lid = new THREE.Group();
    world.rotation.x = VIEW_TILT;
    body.position.copy(HINGE).negate();
    world.add(body, lid);
    scene.add(world);
    camera.position.z = DISTANCE;

    const texture = video ? new THREE.VideoTexture(video) : new THREE.Texture(media as HTMLImageElement);
    texture.colorSpace = THREE.SRGBColorSpace;
    const displayMaterial = new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
    const display = new THREE.Mesh(roundedScreen(), displayMaterial);
    display.position.set(DISPLAY.x, DISPLAY.y, DISPLAY.z).sub(HINGE);
    display.rotation.x = -DISPLAY.lean;
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.978, 0.64), new THREE.MeshBasicMaterial({ color: 0x000000 }));
    glass.position.copy(display.position);
    glass.rotation.copy(display.rotation);
    glass.translateZ(0.002);
    display.translateZ(0.0035);
    lid.add(glass, display);

    const shadowTexture = softShadow();
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.58, 1.14), new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, opacity: 0.78, depthWrite: false, toneMapped: false }));
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, -0.338, 0.14);
    const keyBed = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.318), new THREE.MeshBasicMaterial({ color: 0x000000 }));
    keyBed.rotation.x = -Math.PI / 2;
    keyBed.position.set(0, -0.2983, 0.0075);
    body.add(shadow, keyBed);

    const budget = frameBudget();
    let environment: THREE.WebGLRenderTarget | null = null;
    let loaded = false;
    let dead = false;
    let inView = true;
    let drawn = -1;
    let lastDraw = 0;
    let videoFrame = 0;

    const draw = (opened: number) => {
      if (!renderer || !loaded) return;
      drawn = opened;
      lid.rotation.x = mix(CLOSED_ANGLE, OPEN_ANGLE, opened);
      displayMaterial.color.setScalar(smooth(range(opened, 0.2, 0.8)));
      renderer.render(scene, camera);
    };

    const render = () => {
      const travel = track.offsetHeight - stage.offsetHeight;
      const progress = reduce ? 1 : clamp01(-track.getBoundingClientRect().top / Math.max(1, travel));
      const opened = smooth(range(progress, 0, OPEN_AT));
      const faded = reduce ? 0 : range(progress, 0.04, 0.28);

      intro.style.opacity = String(1 - faded);
      intro.style.transform = `translate3d(0, ${(-faded * 3.5).toFixed(3)}rem, 0)`;
      intro.style.pointerEvents = faded < 0.75 ? "auto" : "none";
      if (glow) glow.style.opacity = String(0.45 + opened * 0.55);
      canvas.style.opacity = loaded ? "1" : "0";

      if (inView && opened !== drawn) {
        const now = performance.now();
        if (renderer && now - lastDraw < 80 && budget.measure(now - lastDraw)) {
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2) * budget.scale());
        }
        lastDraw = now;
        draw(opened);
      }

      if (video && !reduce) {
        const open = opened > 0.6;
        if (open && video.paused) {
          video.currentTime = 0;
          void video.play().catch(() => {});
        } else if (!open && !video.paused) {
          video.pause();
          video.currentTime = 0;
        }
      }

      const settled = loaded ? range(progress, OPEN_AT, OPEN_AT + 0.05) : 0;
      const screenOpacity = renderer ? settled : opened;
      screen.style.opacity = String(screenOpacity);
      screen.style.pointerEvents = screenOpacity > 0.5 ? "auto" : "none";
    };

    const measure = () => {
      const stageWidth = stage.clientWidth;
      const stageHeight = stage.clientHeight;
      const portrait = stageWidth < stageHeight;
      const laptop = portrait ? Math.min(stageWidth * 0.78, stageHeight * 0.52) : Math.min(stageWidth * 0.52, stageHeight * (reduce ? 0.6 : 0.76));
      const hinge = stageHeight * (reduce ? 0.74 : portrait ? 0.61 : 0.63);

      camera.aspect = stageWidth / stageHeight;
      camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(stageHeight / laptop / (2 * DISTANCE)));
      camera.setViewOffset(stageWidth, stageHeight, 0, stageHeight / 2 - hinge, stageWidth, stageHeight);
      camera.updateMatrixWorld();
      lid.rotation.x = OPEN_ANGLE;
      world.updateMatrixWorld(true);
      const corner = (x: number, y: number) => display.localToWorld(new THREE.Vector3((x * DISPLAY.width) / 2, (y * DISPLAY.height) / 2, 0)).project(camera);
      const a = corner(-1, 1);
      const b = corner(1, -1);
      const width = ((b.x - a.x) / 2) * stageWidth;
      screen.style.left = `${((a.x + 1) / 2) * stageWidth}px`;
      screen.style.top = `${((1 - a.y) / 2) * stageHeight}px`;
      screen.style.width = `${width}px`;
      screen.style.height = `${((a.y - b.y) / 2) * stageHeight}px`;
      screen.style.borderRadius = `${(CORNER / DISPLAY.width) * width}px`;

      renderer?.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2) * budget.scale());
      renderer?.setSize(stageWidth, stageHeight, false);
      drawn = -1;
      render();
    };

    const showMedia = () => {
      const width = video ? video.videoWidth : (media as HTMLImageElement).naturalWidth;
      const height = video ? video.videoHeight : (media as HTMLImageElement).naturalHeight;
      if (!width || !height || dead) return;
      const ratio = width / height;
      if (ratio < SCREEN_RATIO) texture.repeat.set(1, ratio / SCREEN_RATIO);
      else texture.repeat.set(SCREEN_RATIO / ratio, 1);
      texture.offset.set((1 - texture.repeat.x) / 2, (1 - texture.repeat.y) * (1 - CROP_Y));
      if (renderer) texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      texture.needsUpdate = true;
      displayMaterial.map = texture;
      displayMaterial.needsUpdate = true;
      drawn = -1;
      render();
    };
    const mediaEvent = video ? "loadeddata" : "load";
    media.addEventListener(mediaEvent, showMedia);
    if (video ? video.readyState >= 2 : (media as HTMLImageElement).complete) showMedia();

    const playFrame = () => {
      const opened = drawn;
      if (inView && opened > 0.2 && Number(screen.style.opacity) < 1) draw(opened);
      videoFrame = video?.requestVideoFrameCallback?.(playFrame) ?? 0;
    };
    if (video && !reduce) videoFrame = video.requestVideoFrameCallback?.(playFrame) ?? 0;

    if (renderer) {
      renderer.toneMapping = THREE.NeutralToneMapping;
      renderer.toneMappingExposure = 1;
      environment = studioLight(renderer);
      scene.environment = environment.texture;
      new GLTFLoader()
        .setMeshoptDecoder(MeshoptDecoder)
        .loadAsync(localModelSrc(MODEL))
        .then(async ({ scene: model }) => {
          if (dead || !renderer) return;
          const meshes: THREE.Mesh[] = [];
          model.traverse((node) => {
            if (node instanceof THREE.Mesh) meshes.push(node);
          });
          const lidParts = new THREE.Group();
          lidParts.position.copy(HINGE).negate();
          lid.add(lidParts);
          body.add(model);
          meshes.forEach((mesh) => {
            const material = mesh.material as THREE.MeshStandardMaterial;
            if (HIDDEN_NODES.includes(mesh.name) || (material.transparent && material.opacity === 0)) mesh.visible = false;
            if (mesh.name === LOGO_NODE) {
              mesh.material = new THREE.MeshStandardMaterial({ color: 0x8d9095, metalness: 1, roughness: 0.12 });
              mesh.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, Math.sin(DISPLAY.lean), Math.cos(DISPLAY.lean)), Math.PI));
            }
            if (mesh.name === KEYS_NODE) mesh.material = new THREE.MeshPhysicalMaterial({ color: 0x474747, roughness: 1, specularIntensity: 0 });
            if (mesh.name === KEY_PLATE_NODE) mesh.material = new THREE.MeshPhysicalMaterial({ color: 0x050506, roughness: 1, specularIntensity: 0 });
            if (Number(mesh.name.split("_")[1]) >= FIRST_LID_NODE) lidParts.add(mesh);
          });
          await renderer.compileAsync(scene, camera);
          if (dead) return;
          loaded = true;
          drawn = -1;
          render();
          ready();
        })
        .catch((error) => {
          if (dead) return;
          console.warn("LaptopScroll: model failed to load", error);
          releaseRenderer(renderer);
          renderer = null;
          render();
          ready();
        });
    }

    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(stage);
    const view = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) render();
    });
    view.observe(track);
    if (!reduce) window.addEventListener("scroll", render, { passive: true });

    return () => {
      dead = true;
      resize.disconnect();
      view.disconnect();
      window.removeEventListener("scroll", render);
      media.removeEventListener(mediaEvent, showMedia);
      if (videoFrame) video?.cancelVideoFrameCallback?.(videoFrame);
      scene.traverse((node) => {
        if (!(node instanceof THREE.Mesh)) return;
        node.geometry.dispose();
        const material = node.material as THREE.Material;
        Object.values(material).forEach((value) => value instanceof THREE.Texture && value.dispose());
        material.dispose();
      });
      texture.dispose();
      environment?.dispose();
      releaseRenderer(renderer);
    };
  }, [imageSrc, videoSrc, ready]);

  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    event.preventDefault();
    if (lenis) {
      lenis.scrollTo(target, { offset: 0, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.history.replaceState(null, "", href);
  };

  const shownStats = stats.slice(0, 3);
  const hasButtons = Boolean(primaryButton || secondaryButton);
  const descriptionLines = description ? description.split("\n").map((line) => line.trim()).filter(Boolean) : [];

  return (
    <section
      data-surface="deep"
      aria-label={ariaLabel || title}
      className={cn("relative w-full bg-transparent text-white", className)}
    >
      <div ref={trackRef} className="relative h-[195svh] w-full md:h-[220svh] motion-reduce:h-svh">
        <div ref={stageRef} className="sticky top-0 h-svh w-full overflow-clip">
          {/* Ambient neon backlight behind the laptop */}
          <div
            ref={glowRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-50 transition-opacity duration-300"
            style={{
              background:
                "radial-gradient(ellipse 52% 38% at 50% 60%, rgba(57,255,20,0.22) 0%, rgba(16,90,10,0.1) 46%, transparent 74%)",
            }}
          />

          {/* Subtle top vignette so heading reads cleanly over moving grass */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[48svh] bg-[linear-gradient(180deg,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.28)_62%,transparent_100%)]"
          />

          {/* Hero intro stack positioned above the closed laptop */}
          <div
            ref={introRef}
            className="absolute inset-x-0 top-[clamp(4.75rem,11svh,7.5rem)] z-20 mx-auto flex w-[var(--container)] flex-col items-center text-center will-change-transform motion-reduce:top-[7svh]"
          >
            <h1 className="neon-text-glow text-balance font-[family-name:var(--font-heading)] text-[clamp(2rem,1.25rem+3.2vw,4.75rem)] uppercase leading-[1.02] text-white [overflow-wrap:anywhere]">
              {title}
            </h1>
            {descriptionLines.length > 0 && (
              <p className="mt-[clamp(0.65rem,1.4svh,1rem)] max-w-[52rem] text-pretty text-[length:var(--text-body)] leading-[1.5] text-white/85">
                {descriptionLines.map((line, i) => (
                  <span key={`${i}-${line}`} className="block md:whitespace-nowrap">
                    {line}
                  </span>
                ))}
              </p>
            )}
            {hasButtons && (
              <div className="mt-[clamp(0.9rem,2svh,1.35rem)] flex flex-wrap items-center justify-center gap-3">
                {primaryButton && (
                  <a
                    href={primaryButton.href}
                    onClick={(e) => handleAnchorClick(e, primaryButton.href)}
                    className="btn-primary group"
                  >
                    <NickhoRollLabel text={primaryButton.text} />
                  </a>
                )}
                {secondaryButton && (
                  <a
                    href={secondaryButton.href}
                    onClick={(e) => handleAnchorClick(e, secondaryButton.href)}
                    className="btn-secondary group"
                  >
                    <NickhoRollLabel text={secondaryButton.text} />
                  </a>
                )}
              </div>
            )}
          </div>

          <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none relative z-10 h-full w-full opacity-0" />

          {/* Live screen overlay matched to 3D display corners */}
          <div ref={screenRef} className="@container absolute z-20 overflow-hidden bg-black opacity-0 pointer-events-none">
            {videoSrc ? (
              <video
                src={videoSrc}
                crossOrigin="anonymous"
                aria-label={imageAlt || title}
                muted
                loop
                playsInline
                preload="auto"
                className="h-full w-full object-cover object-[50%_28%]"
              />
            ) : (
              <img
                src={imageSrc}
                crossOrigin="anonymous"
                alt={imageAlt}
                draggable={false}
                className="h-full w-full object-cover object-[50%_28%]"
              />
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_24%,rgba(57,255,20,0.22)_0%,transparent_44%),linear-gradient(90deg,rgb(0_0_0/0.82)_0%,rgb(0_0_0/0.28)_50%,rgb(0_0_0/0.72)_100%),linear-gradient(0deg,rgb(0_0_0/0.9)_0%,rgb(0_0_0/0.2)_44%,rgb(0_0_0/0.46)_100%)]"
            />

            <div className="absolute inset-0 flex flex-col justify-between p-[4.5cqw] text-white">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center rounded-[1cqw] border border-white/15 bg-black/45 px-[1.8cqw] py-[0.9cqw] font-[family-name:var(--font-heading)] text-[1.6cqw] uppercase leading-none tracking-[0.06em] backdrop-blur-md">
                  {brand}
                </span>
                <span
                  aria-hidden="true"
                  className="flex size-[3.8cqw] flex-col items-center justify-center gap-[0.55cqw] rounded-[0.9cqw] border border-white/60 bg-[linear-gradient(155deg,rgba(168,255,145,0.95)_0%,rgba(57,255,20,0.9)_50%,rgba(28,190,0,0.95)_100%)] shadow-[0_0_14px_rgba(57,255,20,0.55)]"
                >
                  <span className="h-[0.26cqw] w-[1.6cqw] bg-black" />
                  <span className="h-[0.26cqw] w-[1.6cqw] bg-black" />
                </span>
              </div>

              <div className="flex items-end justify-between gap-[3cqw]">
                <div className="flex min-w-0 max-w-[58%] flex-col gap-[1.3cqw]">
                  <p className="neon-text-glow text-balance font-[family-name:var(--font-heading)] text-[5.1cqw] uppercase leading-[0.98] text-white">
                    {title}
                  </p>
                  {descriptionLines.length > 0 && (
                    <p className="text-[1.4cqw] leading-[1.38] text-white/85">
                      {descriptionLines.map((line, i) => (
                        <span key={`${i}-${line}`} className="block whitespace-nowrap">
                          {line}
                        </span>
                      ))}
                    </p>
                  )}
                  {hasButtons && (
                    <div className="flex flex-wrap gap-[1.2cqw] pt-[0.4cqw]">
                      {primaryButton && (
                        <a
                          href={primaryButton.href}
                          onClick={(e) => handleAnchorClick(e, primaryButton.href)}
                          className="inline-flex items-center rounded-[1cqw] border border-white/60 bg-[linear-gradient(160deg,rgba(168,255,145,0.96)_0%,rgba(57,255,20,0.92)_48%,rgba(30,198,0,0.96)_100%)] px-[2.2cqw] py-[1.1cqw] font-[family-name:var(--font-heading)] text-[1.6cqw] uppercase leading-none text-black shadow-[0_0_14px_rgba(57,255,20,0.6)] transition-transform duration-200 hover:-translate-y-px"
                        >
                          {primaryButton.text}
                        </a>
                      )}
                      {secondaryButton && (
                        <a
                          href={secondaryButton.href}
                          onClick={(e) => handleAnchorClick(e, secondaryButton.href)}
                          className="inline-flex items-center rounded-[1cqw] border border-white/30 bg-black/55 px-[2.2cqw] py-[1.1cqw] font-[family-name:var(--font-heading)] text-[1.6cqw] uppercase leading-none text-white backdrop-blur-md transition-colors duration-200 hover:border-accent/70 hover:text-accent"
                        >
                          {secondaryButton.text}
                        </a>
                      )}
                    </div>
                  )}
                </div>

                {shownStats.length > 0 && (
                  <ul className="grid shrink-0 grid-cols-3 gap-[2.2cqw] rounded-[1.8cqw] border border-white/20 bg-black/55 px-[2.3cqw] py-[1.5cqw] text-right backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_0_24px_rgba(57,255,20,0.18)]">
                    {shownStats.map((stat, i) => (
                      <li key={`${i}-${stat.label}`} className="flex flex-col items-end">
                        <span className="neon-text-glow font-[family-name:var(--font-heading)] text-[3.3cqw] uppercase leading-none text-white tabular-nums">
                          {stat.value}
                        </span>
                        <span className="mt-[0.4cqw] whitespace-nowrap text-[1.2cqw] leading-tight text-white/80">
                          {stat.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Below-laptop stats panel & 1-on-1 training banner */}
      {(shownStats.length > 0 || trainingBanner) && (
        <div className="relative z-20 mx-auto -mt-[clamp(1.5rem,4svh,3rem)] flex w-[var(--container)] flex-col gap-5 pb-[clamp(1.5rem,4svh,3rem)] lg:flex-row lg:items-center lg:justify-between">
          {trainingBanner && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: expoOut }}
              className="w-full lg:max-w-[34rem]"
            >
              <a
                href={trainingBanner.href}
                onClick={(e) => handleAnchorClick(e, trainingBanner.href)}
                aria-label={`${trainingBanner.text} — ${trainingBanner.ctaText}`}
                className="glass-panel group relative flex w-full items-center justify-between gap-3 overflow-hidden rounded-[var(--radius-card)] border-accent/45 px-4 py-3.5 text-foreground shadow-[inset_0_1px_1px_rgba(255,255,255,0.48),inset_0_-1px_2px_rgba(57,255,20,0.4),0_26px_64px_-18px_rgba(0,0,0,0.95),0_0_38px_-12px_rgba(57,255,20,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/80 hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.6),inset_0_-1px_2px_rgba(57,255,20,0.52),0_26px_64px_-14px_rgba(0,0,0,0.96),0_0_44px_-8px_rgba(57,255,20,0.58)] sm:px-5 sm:py-4"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.72)_38%,rgba(57,255,20,0.85)_58%,transparent_100%)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(57,255,20,0.12)_0%,rgba(57,255,20,0.18)_48%,transparent_100%)] opacity-85 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="relative flex min-w-0 items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="size-2.5 shrink-0 animate-pulse rounded-full bg-accent shadow-[0_0_12px_rgba(57,255,20,0.8)]"
                  />
                  <span className="truncate font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase leading-tight tracking-[0.04em] text-white">
                    {trainingBanner.text}
                  </span>
                </span>
                <span className="relative inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/45 bg-accent/15 px-3 py-1.5 text-[length:var(--text-small)] font-semibold leading-none text-accent shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)] transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-black sm:px-3.5 sm:py-2">
                  <span className="hidden sm:inline">{trainingBanner.ctaText}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
                    strokeWidth={2.4}
                  />
                </span>
              </a>
            </motion.div>
          )}

          {shownStats.length > 0 && (
            <ul className="glass-panel grid shrink-0 grid-cols-3 gap-[clamp(1rem,2.5vw,2.5rem)] rounded-[var(--radius-card)] px-[clamp(1.25rem,2.4vw,2.25rem)] py-[clamp(1rem,2vw,1.5rem)] lg:text-right">
              {shownStats.map((stat, i) => (
                <li key={`${i}-${stat.label}`} className="flex min-w-0 flex-col lg:items-end">
                  <NickhoOdometer
                    value={stat.value}
                    delay={0.1 + i * 0.12}
                    duration={1.1}
                    ease={power3Out}
                    stagger={0.07}
                    className="neon-text-glow font-[family-name:var(--font-heading)] text-[clamp(2rem,1.2rem+2.4vw,3.5rem)] uppercase text-white"
                  />
                  <p className="text-[length:var(--text-small)] leading-[1.4] text-white/85">
                    {stat.label}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
};

export default LaptopScroll;
