"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import * as THREE from "three";
import { motion, useReducedMotion } from "motion/react";
import { MapPin } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { canUseWebGL, createRenderer, releaseRenderer } from "@/components/kit/webgl";
import { useKitMotion } from "@/components/kit/kitMotion";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import { resolveColor } from "./resolveColor";
import landMask from "./geo/landMask.json";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type GlobeLocationRow = { label: string; value: string };

export type GlobeLocationItem = {
  lat: number;
  lng: number;
  label: string;
  title: string;
  lines?: string[];
  rows?: GlobeLocationRow[];
  href?: string;
};

type GlobeLocationProps = {
  title?: string;
  description?: string;
  locations: GlobeLocationItem[];
  linkLabel?: string;
  secondaryLink?: { text: string; href: string };
  ariaLabel?: string;
  className?: string;
};

const GLOBE = 0.78;
const RAD = Math.PI / 180;
const CELL = 180 / landMask.length;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const PULSE = 3.8;
const FLY_MS = 1050;
const FLY_MS_CALM = 600;
const MAX_TILT = 1.15;

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const wrapAngle = (delta: number) => {
  let d = delta % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
};

const directionsUrl = (l: GlobeLocationItem) => `https://www.google.com/maps/dir/?api=1&destination=${l.lat},${l.lng}`;

const BALL_VERTEX = `
uniform vec2 uAspect;
uniform float uScale;
varying vec2 vAt;
void main() {
  vAt = (position.xy * uAspect) / (${GLOBE.toFixed(3)} * uScale);
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

const BALL_FRAGMENT = `
uniform vec3 uSurface, uShade, uAccent;
uniform float uRadius;
varying vec2 vAt;
void main() {
  float r = length(vAt);
  vec2 light = normalize(vec2(-0.48, 0.78));
  float side = dot(vAt / max(r, 0.001), light) * 0.5 + 0.5;
  float ball = clamp((1.0 - r) * uRadius + 0.5, 0.0, 1.0);
  float z = sqrt(max(0.0, 1.0 - r * r));
  vec3 normal = vec3(vAt, z);
  float lit = dot(normal, normalize(vec3(light * 0.7, 0.85)));
  vec3 color = mix(uShade, uSurface, smoothstep(-0.35, 0.82, lit));
  float fresnel = pow(max(0.0001, 1.0 - z), 2.8);
  color = mix(color, uAccent, fresnel * (0.34 + 0.52 * side));
  color += vec3(1.0) * pow(max(0.0001, lit), 18.0) * 0.1;
  float rimDist = (r - 0.996) * 90.0;
  float rimLine = exp(-(rimDist * rimDist)) * 0.62;
  float air = 1.0 - smoothstep(1.0, 1.24, r);
  float halo = air * air * (0.14 + 0.34 * side);
  float grain = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 180.0;
  float alpha = clamp(max(mix(halo, 1.0, ball), rimLine), 0.0, 1.0);
  vec3 haloColor = mix(uAccent * 0.65, uAccent, side);
  color = max(mix(haloColor, color, ball) + uAccent * rimLine * 0.65 + grain, vec3(0.0));
  gl_FragColor = vec4(color * alpha, alpha);
}`;

const GRID_VERTEX = `
uniform mat3 uTurn;
uniform vec2 uAspect;
uniform float uScale;
varying float vDepth;
void main() {
  vec3 rotated = uTurn * position;
  vDepth = rotated.z;
  gl_Position = vec4((rotated.xy * ${GLOBE.toFixed(3)} * uScale) / uAspect, 0.0, 1.0);
}`;

const GRID_FRAGMENT = `
uniform vec3 uAccent;
varying float vDepth;
void main() {
  float vis = smoothstep(-0.05, 0.35, vDepth);
  float alpha = vis * 0.16;
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(uAccent * alpha, alpha);
}`;

const DOT_VERTEX = `
attribute vec2 aMark;
uniform mat3 uTurn;
uniform vec2 uAspect;
uniform float uRadius, uDot, uScale;
varying vec3 vNormal;
varying vec2 vMark;
varying float vDot, vSize;
void main() {
  vNormal = uTurn * position;
  vMark = aMark;
  vDot = aMark.x > 0.0 ? uRadius * 0.016 * aMark.x : uDot;
  vSize = 2.0 * (vDot * (aMark.x > 0.0 ? ${PULSE.toFixed(1)} : 1.0) + 1.0);
  gl_PointSize = vSize;
  gl_Position = vNormal.z > 0.0 ? vec4((vNormal.xy * ${GLOBE.toFixed(3)} * uScale) / uAspect, 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`;

const DOT_FRAGMENT = `
uniform vec3 uInk, uMarker;
uniform float uTime;
varying vec3 vNormal;
varying vec2 vMark;
varying float vDot, vSize;
float disc(vec2 at, float size) {
  float wide = max(size, 0.6);
  float thin = max(size * vNormal.z, 0.6);
  float f = length(at / vec2(thin, wide));
  float slope = max(length(at / vec2(thin * thin, wide * wide)) / max(f, 0.001), 1.0 / wide);
  return clamp(0.5 - (f - 1.0) / slope, 0.0, 1.0) * (size * size * vNormal.z) / (wide * thin);
}
void main() {
  if (vNormal.z <= 0.0) discard;
  vec2 p = (gl_PointCoord - 0.5) * vec2(vSize, -vSize);
  float lenXY = length(vNormal.xy);
  vec2 dir = lenXY > 0.0001 ? vNormal.xy / lenXY : vec2(1.0, 0.0);
  vec2 at = vec2(dot(p, dir), dot(p, vec2(-dir.y, dir.x)));
  float edge = smoothstep(0.0, 0.24, vNormal.z);
  float alpha;
  vec3 color;
  if (vMark.x > 0.0) {
    float wave = fract(uTime * 0.48 + vMark.y);
    float ring = disc(at, vDot * mix(1.0, ${PULSE.toFixed(1)}, 1.0 - (1.0 - wave) * (1.0 - wave))) * (1.0 - wave) * 0.62;
    color = uMarker;
    alpha = max(disc(at, vDot * 0.92), ring) * edge;
  } else {
    float lit = dot(vNormal, normalize(vec3(-0.36, 0.6, 0.8)));
    color = mix(uInk * 0.62, uInk, smoothstep(-0.2, 0.8, lit));
    alpha = disc(at, vDot) * mix(0.32, 0.9, smoothstep(-0.2, 0.85, lit)) * edge;
  }
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(color * alpha, alpha);
}`;

const ARC_VERTEX = `
attribute float aArcAlpha;
uniform mat3 uTurn;
uniform vec2 uAspect;
uniform float uScale;
varying float vDepth;
varying float vArcAlpha;
void main() {
  vec3 rotated = uTurn * position;
  vDepth = rotated.z;
  vArcAlpha = aArcAlpha;
  gl_Position = vec4((rotated.xy * ${GLOBE.toFixed(3)} * uScale) / uAspect, 0.0, 1.0);
}`;

const ARC_FRAGMENT = `
uniform vec3 uAccent;
varying float vDepth;
varying float vArcAlpha;
void main() {
  float vis = smoothstep(-0.08, 0.22, vDepth);
  float alpha = vis * vArcAlpha;
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(uAccent * alpha, alpha);
}`;

const isLand = (lat: number, lng: number) => {
  const row = Math.min(landMask.length - 1, Math.max(0, Math.floor((90 - lat) / CELL)));
  const column = Math.floor((((lng + 180) % 360) + 360) % 360 / CELL);
  return (parseInt(landMask[row][column >> 2], 16) & (8 >> (column & 3))) > 0;
};

const toPoint = (lat: number, lng: number): [number, number, number] => [
  Math.cos(lat) * Math.sin(lng),
  Math.sin(lat),
  Math.cos(lat) * Math.cos(lng),
];

const buildLandPoints = (total: number) => {
  const out: [number, number, number][] = [];
  for (let i = 0; i < total; i++) {
    const lat = Math.asin(1 - (2 * (i + 0.5)) / total);
    const lng = (i * GOLDEN) % (Math.PI * 2);
    if (isLand(lat / RAD, lng / RAD)) out.push(toPoint(lat, lng));
  }
  return out;
};

const buildDots = (total: number, locations: GlobeLocationItem[]) => {
  const position: number[] = [];
  const mark: number[] = [];
  const spots = locations.map((loc) => ({ at: toPoint(loc.lat * RAD, loc.lng * RAD), reach: Math.cos(0.024) }));
  const add = (lat: number, lng: number, size: number, phase: number) => {
    const at = toPoint(lat, lng);
    if (!size && spots.some((spot) => spot.at[0] * at[0] + spot.at[1] * at[1] + spot.at[2] * at[2] > spot.reach)) return;
    position.push(...at);
    mark.push(size, phase);
  };
  for (let i = 0; i < total; i++) {
    const lat = Math.asin(1 - (2 * (i + 0.5)) / total);
    const lng = (i * GOLDEN) % (Math.PI * 2);
    if (isLand(lat / RAD, lng / RAD)) add(lat, lng, 0, 0);
  }
  locations.forEach((loc, i) => add(loc.lat * RAD, loc.lng * RAD, 1.0, (i * 0.37) % 1));
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute("aMark", new THREE.Float32BufferAttribute(mark, 2));
  return geometry;
};

const buildGraticule = () => {
  const positions: number[] = [];
  const step = 30;
  const segs = 72;
  for (let latDeg = -60; latDeg <= 60; latDeg += step) {
    const lat = latDeg * RAD;
    for (let s = 0; s < segs; s++) {
      const lng0 = (s / segs) * Math.PI * 2;
      const lng1 = ((s + 1) / segs) * Math.PI * 2;
      positions.push(...toPoint(lat, lng0), ...toPoint(lat, lng1));
    }
  }
  for (let lngDeg = 0; lngDeg < 180; lngDeg += step) {
    const lng = lngDeg * RAD;
    for (let s = 0; s < segs; s++) {
      const a0 = (s / segs) * Math.PI * 2;
      const a1 = ((s + 1) / segs) * Math.PI * 2;
      positions.push(
        Math.cos(a0) * Math.sin(lng),
        Math.sin(a0),
        Math.cos(a0) * Math.cos(lng),
        Math.cos(a1) * Math.sin(lng),
        Math.sin(a1),
        Math.cos(a1) * Math.cos(lng),
      );
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  return geometry;
};

const buildArcs = (locations: GlobeLocationItem[], originIndex: number, prevIndex: number) => {
  const positions: number[] = [];
  const alphas: number[] = [];
  const origin = locations[originIndex];
  if (!origin || locations.length < 2) {
    const empty = new THREE.BufferGeometry();
    empty.setAttribute("position", new THREE.Float32BufferAttribute([], 3));
    empty.setAttribute("aArcAlpha", new THREE.Float32BufferAttribute([], 1));
    return empty;
  }
  const vStart = new THREE.Vector3(...toPoint(origin.lat * RAD, origin.lng * RAD));
  const segments = 48;
  locations.forEach((loc, idx) => {
    if (idx === originIndex) return;
    const vEnd = new THREE.Vector3(...toPoint(loc.lat * RAD, loc.lng * RAD));
    const dist = vStart.distanceTo(vEnd);
    const lift = 0.06 + dist * 0.16;
    const isRoute = idx === prevIndex;
    const baseA = isRoute ? 0.5 : 0.24;
    const peakA = isRoute ? 0.5 : 0.42;
    for (let s = 0; s < segments; s++) {
      const t0 = s / segments;
      const t1 = (s + 1) / segments;
      const p0 = vStart.clone().lerp(vEnd, t0).normalize().multiplyScalar(1 + Math.sin(t0 * Math.PI) * lift);
      const p1 = vStart.clone().lerp(vEnd, t1).normalize().multiplyScalar(1 + Math.sin(t1 * Math.PI) * lift);
      positions.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z);
      alphas.push(baseA + Math.sin(t0 * Math.PI) * peakA, baseA + Math.sin(t1 * Math.PI) * peakA);
    }
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("aArcAlpha", new THREE.Float32BufferAttribute(alphas, 1));
  return geometry;
};

type GlobeController = {
  flyTo: (index: number, immediate?: boolean) => void;
};

const GlobeLocation = ({
  title,
  description,
  locations,
  linkLabel = "Cómo llegar",
  secondaryLink,
  ariaLabel = "Sedes internacionales",
  className,
}: GlobeLocationProps) => {
  const uid = useId();
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const wrapRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const pinRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeRef = useRef(0);
  const prevRef = useRef(0);
  const controllerRef = useRef<GlobeController | null>(null);
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const [mode, setMode] = useState<"webgl" | "canvas2d">(() =>
    typeof document !== "undefined" && !canUseWebGL() ? "canvas2d" : "webgl",
  );

  const count = locations.length;
  const key = JSON.stringify(locations.map((l) => ({ lat: l.lat, lng: l.lng, title: l.title, label: l.label })));

  const selectLocation = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(locations.length - 1, index));
    if (clamped !== activeRef.current) {
      prevRef.current = activeRef.current;
      activeRef.current = clamped;
      setActive(clamped);
    }
    controllerRef.current?.flyTo(clamped, false);
  }, [locations.length]);

  useEffect(() => {
    const host = stageRef.current;
    if (!host) return;
    const places: GlobeLocationItem[] = JSON.parse(key);
    if (!places.length) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const readRgba = (value: string) => resolveColor(host, value);
    const mixRgba = (
      a: readonly [number, number, number, number],
      b: readonly [number, number, number, number],
      t: number,
    ): [number, number, number, number] => [
      Math.round(a[0] + (b[0] - a[0]) * t),
      Math.round(a[1] + (b[1] - a[1]) * t),
      Math.round(a[2] + (b[2] - a[2]) * t),
      1,
    ];
    const cardRgba = readRgba("var(--card)");
    const bgRgba = readRgba("var(--background)");
    const fgRgba = readRgba("var(--foreground)");
    const accentRgba = readRgba("var(--accent)");
    const surfaceRgba = mixRgba(cardRgba, accentRgba, 0.22);
    const shadeRgba = mixRgba(bgRgba, cardRgba, 0.12);
    const inkRgba = mixRgba(fgRgba, accentRgba, 0.1);

    const placeVectors = places.map((loc) => new THREE.Vector3(...toPoint(loc.lat * RAD, loc.lng * RAD)));
    const projected = new THREE.Vector3();
    const tiltTurn = new THREE.Matrix4();
    const spinTurn = new THREE.Matrix4();
    const turn = new THREE.Matrix3();

    const startLoc = places[activeRef.current] ?? places[0];
    let spin = -startLoc.lng * RAD;
    let tilt = THREE.MathUtils.clamp(startLoc.lat * RAD, -MAX_TILT, MAX_TILT);
    let spinSpeed = 0;
    let tiltSpeed = 0;
    let scalePulse = 1;
    let animTime = 0.4;
    let width = Math.max(1, host.clientWidth);
    let height = Math.max(1, host.clientHeight);
    let inView = true;
    let rafId = 0;
    let last = performance.now();
    let disposed = false;

    const fly = {
      active: false,
      start: 0,
      duration: FLY_MS,
      fromSpin: spin,
      fromTilt: tilt,
      deltaSpin: 0,
      deltaTilt: 0,
      arcDistance: 0,
    };

    const drag = { id: -1, x: 0, y: 0, at: 0 };

    const updatePins = (rPx: number) => {
      placeVectors.forEach((vec, i) => {
        const el = pinRefs.current[i];
        if (!el) return;
        projected.copy(vec).applyMatrix3(turn);
        const isSelected = i === activeRef.current;
        const visible = projected.z > 0.02;
        const px = width * 0.5 + projected.x * rPx;
        const py = height * 0.5 - projected.y * rPx;
        const scale = visible ? (isSelected ? 1 : 0.9) : 0.5;
        el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale})`;
        el.style.opacity = visible ? (projected.z > 0.18 ? "1" : String(Math.max(0, (projected.z - 0.02) / 0.16))) : "0";
        el.style.pointerEvents = visible ? "auto" : "none";
        el.style.zIndex = isSelected ? "25" : "20";
      });
    };

    const stepMotion = (now: number) => {
      const delta = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      if (fly.active) {
        const progress = Math.min(1, (now - fly.start) / fly.duration);
        const eased = easeInOutCubic(progress);
        spin = fly.fromSpin + fly.deltaSpin * eased;
        tilt = THREE.MathUtils.clamp(fly.fromTilt + fly.deltaTilt * eased, -MAX_TILT, MAX_TILT);
        const bump = Math.sin(progress * Math.PI);
        scalePulse = 1 + bump * Math.min(0.06, 0.02 + fly.arcDistance * 0.03);
        if (progress >= 1) {
          fly.active = false;
          scalePulse = 1;
        }
      } else {
        scalePulse = 1;
        if (drag.id < 0) {
          spin += spinSpeed * delta;
          tilt = THREE.MathUtils.clamp(tilt + tiltSpeed * delta, -MAX_TILT, MAX_TILT);
          const decay = Math.exp(-delta * 3.4);
          spinSpeed *= decay;
          tiltSpeed *= decay;
        }
      }

      if (!calm) animTime += delta;
      turn.setFromMatrix4(tiltTurn.makeRotationX(tilt).multiply(spinTurn.makeRotationY(spin)));
      return delta;
    };

    const beginFly = (index: number, immediate: boolean, onArcsChange?: (idx: number, prev: number) => void) => {
      const targetLoc = places[index];
      if (!targetLoc) return;
      onArcsChange?.(index, prevRef.current);

      const targetSpin = -targetLoc.lng * RAD;
      const targetTilt = THREE.MathUtils.clamp(targetLoc.lat * RAD, -MAX_TILT, MAX_TILT);
      spinSpeed = 0;
      tiltSpeed = 0;

      if (immediate) {
        fly.active = false;
        spin = targetSpin;
        tilt = targetTilt;
        scalePulse = 1;
        return;
      }

      const dSpin = wrapAngle(targetSpin - spin);
      const dTilt = targetTilt - tilt;
      fly.active = true;
      fly.start = performance.now();
      fly.duration = calm ? FLY_MS_CALM : FLY_MS;
      fly.fromSpin = spin;
      fly.fromTilt = tilt;
      fly.deltaSpin = dSpin;
      fly.deltaTilt = dTilt;
      fly.arcDistance = Math.hypot(dSpin, dTilt);
    };

    const onDown = (event: PointerEvent) => {
      if (drag.id >= 0 || event.button !== 0) return;
      if ((event.target as HTMLElement | null)?.closest("button")) return;
      Object.assign(drag, { id: event.pointerId, x: event.clientX, y: event.clientY, at: event.timeStamp });
      try {
        host.setPointerCapture(event.pointerId);
      } catch {
        // Ignore synthetic or canceled pointer capture attempts
      }
      fly.active = false;
      scalePulse = 1;
      spinSpeed = 0;
      tiltSpeed = 0;
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerId !== drag.id) return;
      const reach = Math.max(1, Math.min(host.clientWidth, host.clientHeight) * 0.5 * GLOBE);
      const dx = (event.clientX - drag.x) / reach;
      const dy = (event.clientY - drag.y) / reach;
      const gap = Math.max(0.004, (event.timeStamp - drag.at) / 1000);
      spin += dx;
      tilt = THREE.MathUtils.clamp(tilt + dy, -MAX_TILT, MAX_TILT);
      spinSpeed = THREE.MathUtils.lerp(spinSpeed, THREE.MathUtils.clamp(dx / gap, -6, 6), 0.4);
      tiltSpeed = THREE.MathUtils.lerp(tiltSpeed, THREE.MathUtils.clamp(dy / gap, -4, 4), 0.4);
      Object.assign(drag, { x: event.clientX, y: event.clientY, at: event.timeStamp });
      scheduleFrame();
    };
    const onUp = (event: PointerEvent) => {
      if (event.pointerId !== drag.id) return;
      drag.id = -1;
      if (calm || event.timeStamp - drag.at > 80) {
        spinSpeed = 0;
        tiltSpeed = 0;
      }
    };
    const onLost = () => {
      drag.id = -1;
    };

    host.addEventListener("pointerdown", onDown);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerup", onUp);
    host.addEventListener("pointercancel", onUp);
    host.addEventListener("lostpointercapture", onLost);

    let renderFrame = () => {};
    let cleanupRenderer = () => {};
    let onContextLost: ((e: Event) => void) | null = null;

    const scheduleFrame = () => {
      if (disposed || rafId) return;
      last = performance.now();
      rafId = requestAnimationFrame(loop);
    };

    const loop = (now: number) => {
      rafId = 0;
      if (disposed) return;
      stepMotion(now);
      renderFrame();
      const needsMore = inView || fly.active || drag.id >= 0 || Math.hypot(spinSpeed, tiltSpeed) > 0.005;
      if (needsMore) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const renderer = mode === "webgl" ? createRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" }) : null;

    if (renderer) {
      const canvas = renderer.domElement;
      canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
      host.appendChild(canvas);

      const maxRatio = Math.min(2, Math.max(1, 2200 / Math.max(1, host.clientWidth)));
      const ratio = Math.min(window.devicePixelRatio || 1, maxRatio);

      const scene = new THREE.Scene();
      const camera = new THREE.Camera();

      const surface = new THREE.Color(surfaceRgba[0] / 255, surfaceRgba[1] / 255, surfaceRgba[2] / 255);
      const shade = new THREE.Color(shadeRgba[0] / 255, shadeRgba[1] / 255, shadeRgba[2] / 255);
      const ink = new THREE.Color(inkRgba[0] / 255, inkRgba[1] / 255, inkRgba[2] / 255);
      const accent = new THREE.Color(accentRgba[0] / 255, accentRgba[1] / 255, accentRgba[2] / 255);

      const radius = { value: 1 };
      const scaleUniform = { value: 1 };
      const aspect = { value: new THREE.Vector2(1, 1) };

      const ballUniforms = {
        uAspect: aspect,
        uScale: scaleUniform,
        uRadius: radius,
        uSurface: { value: surface },
        uShade: { value: shade },
        uAccent: { value: accent },
      };
      const gridUniforms = {
        uAspect: aspect,
        uScale: scaleUniform,
        uTurn: { value: turn },
        uAccent: { value: accent },
      };
      const dotUniforms = {
        uAspect: aspect,
        uScale: scaleUniform,
        uRadius: radius,
        uTurn: { value: turn },
        uDot: { value: 1 },
        uTime: { value: animTime },
        uInk: { value: ink },
        uMarker: { value: accent },
      };
      const arcUniforms = {
        uAspect: aspect,
        uScale: scaleUniform,
        uTurn: { value: turn },
        uAccent: { value: accent },
      };

      const total = Math.round(THREE.MathUtils.clamp((4 * Math.PI * (Math.max(host.clientWidth, 320) * 0.5 * GLOBE) ** 2) / 38, 16000, 34000));
      const ballGeometry = new THREE.PlaneGeometry(2, 2);
      const ballMaterial = new THREE.ShaderMaterial({
        vertexShader: BALL_VERTEX,
        fragmentShader: BALL_FRAGMENT,
        uniforms: ballUniforms,
        blending: THREE.NoBlending,
        depthTest: false,
        depthWrite: false,
      });
      const gridGeometry = buildGraticule();
      const gridMaterial = new THREE.ShaderMaterial({
        vertexShader: GRID_VERTEX,
        fragmentShader: GRID_FRAGMENT,
        uniforms: gridUniforms,
        transparent: true,
        premultipliedAlpha: true,
        depthTest: false,
        depthWrite: false,
      });
      const dotGeometry = buildDots(total, places);
      const dotMaterial = new THREE.ShaderMaterial({
        vertexShader: DOT_VERTEX,
        fragmentShader: DOT_FRAGMENT,
        uniforms: dotUniforms,
        transparent: true,
        premultipliedAlpha: true,
        depthTest: false,
        depthWrite: false,
      });
      let arcGeometry = buildArcs(places, activeRef.current, prevRef.current);
      const arcMaterial = new THREE.ShaderMaterial({
        vertexShader: ARC_VERTEX,
        fragmentShader: ARC_FRAGMENT,
        uniforms: arcUniforms,
        transparent: true,
        premultipliedAlpha: true,
        depthTest: false,
        depthWrite: false,
      });

      const ball = new THREE.Mesh(ballGeometry, ballMaterial);
      const grid = new THREE.LineSegments(gridGeometry, gridMaterial);
      const dots = new THREE.Points(dotGeometry, dotMaterial);
      const arcs = new THREE.LineSegments(arcGeometry, arcMaterial);
      ball.frustumCulled = false;
      grid.frustumCulled = false;
      dots.frustumCulled = false;
      arcs.frustumCulled = false;
      grid.renderOrder = 1;
      dots.renderOrder = 2;
      arcs.renderOrder = 3;
      scene.add(ball, grid, dots, arcs);

      const resize = () => {
        width = Math.max(1, host.clientWidth);
        height = Math.max(1, host.clientHeight);
        renderer.setPixelRatio(ratio);
        renderer.setSize(width, height, false);
        renderFrame();
      };

      renderFrame = () => {
        if (width < 2 || height < 2) return;
        const minDim = Math.max(1, Math.min(width, height));
        aspect.value.set(width / minDim, height / minDim);
        scaleUniform.value = scalePulse;
        const rPx = minDim * 0.5 * GLOBE * scalePulse;
        radius.value = rPx * ratio;
        dotUniforms.uDot.value = radius.value * Math.sqrt((4 * Math.PI) / total) * 0.28;
        dotUniforms.uTime.value = animTime;
        renderer.render(scene, camera);
        updatePins(rPx);
      };

      onContextLost = (event: Event) => {
        event.preventDefault();
        setMode("canvas2d");
      };
      canvas.addEventListener("webglcontextlost", onContextLost, false);

      controllerRef.current = {
        flyTo: (index: number, immediate = false) => {
          beginFly(index, immediate, (idx, prev) => {
            const nextArcs = buildArcs(places, idx, prev);
            arcGeometry.dispose();
            arcGeometry = nextArcs;
            arcs.geometry = arcGeometry;
          });
          stepMotion(performance.now());
          renderFrame();
          scheduleFrame();
        },
      };

      const sizes = new ResizeObserver(resize);
      sizes.observe(host);
      resize();

      cleanupRenderer = () => {
        sizes.disconnect();
        if (onContextLost) canvas.removeEventListener("webglcontextlost", onContextLost);
        ballGeometry.dispose();
        ballMaterial.dispose();
        gridGeometry.dispose();
        gridMaterial.dispose();
        dotGeometry.dispose();
        dotMaterial.dispose();
        arcGeometry.dispose();
        arcMaterial.dispose();
        releaseRenderer(renderer);
        canvas.remove();
      };
    } else {
      // Canvas 2D orthographic 3D globe fallback so the globe always renders and rotates smoothly
      const canvas = document.createElement("canvas");
      canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
      host.appendChild(canvas);
      const ctx = canvas.getContext("2d");
      const landPoints = buildLandPoints(6500);
      const vec = new THREE.Vector3();
      const vEnd = new THREE.Vector3();
      const vMid = new THREE.Vector3();

      const accentHex = `rgb(${accentRgba[0]}, ${accentRgba[1]}, ${accentRgba[2]})`;
      const surfaceHex = `rgb(${surfaceRgba[0]}, ${surfaceRgba[1]}, ${surfaceRgba[2]})`;
      const shadeHex = `rgb(${shadeRgba[0]}, ${shadeRgba[1]}, ${shadeRgba[2]})`;
      const inkHex = `${inkRgba[0]}, ${inkRgba[1]}, ${inkRgba[2]}`;
      const accentRgb = `${accentRgba[0]}, ${accentRgba[1]}, ${accentRgba[2]}`;

      const resize = () => {
        width = Math.max(1, host.clientWidth);
        height = Math.max(1, host.clientHeight);
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
        renderFrame();
      };

      renderFrame = () => {
        if (!ctx || width < 2 || height < 2) return;
        ctx.clearRect(0, 0, width, height);
        const cx = width * 0.5;
        const cy = height * 0.5;
        const rPx = Math.min(width, height) * 0.5 * GLOBE * scalePulse;

        // Ambient halo
        const halo = ctx.createRadialGradient(cx - rPx * 0.2, cy - rPx * 0.25, rPx * 0.55, cx, cy, rPx * 1.25);
        halo.addColorStop(0, `rgba(${accentRgb}, 0.22)`);
        halo.addColorStop(0.65, `rgba(${accentRgb}, 0.08)`);
        halo.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(cx, cy, rPx * 1.25, 0, Math.PI * 2);
        ctx.fill();

        // Sphere fill
        const sphere = ctx.createRadialGradient(cx - rPx * 0.35, cy - rPx * 0.38, rPx * 0.1, cx, cy, rPx);
        sphere.addColorStop(0, surfaceHex);
        sphere.addColorStop(0.7, shadeHex);
        sphere.addColorStop(1, `rgba(${accentRgb}, 0.32)`);
        ctx.fillStyle = sphere;
        ctx.beginPath();
        ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
        ctx.fill();

        // Rim stroke
        ctx.strokeStyle = `rgba(${accentRgb}, 0.55)`;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Graticule meridians and parallels
        ctx.strokeStyle = `rgba(${accentRgb}, 0.16)`;
        ctx.lineWidth = 0.8;
        for (let latDeg = -60; latDeg <= 60; latDeg += 30) {
          const lat = latDeg * RAD;
          let drawing = false;
          ctx.beginPath();
          for (let s = 0; s <= 64; s++) {
            const lng = (s / 64) * Math.PI * 2;
            vec.set(...toPoint(lat, lng)).applyMatrix3(turn);
            if (vec.z > 0) {
              const px = cx + vec.x * rPx;
              const py = cy - vec.y * rPx;
              if (!drawing) {
                ctx.moveTo(px, py);
                drawing = true;
              } else {
                ctx.lineTo(px, py);
              }
            } else {
              drawing = false;
            }
          }
          ctx.stroke();
        }
        for (let lngDeg = 0; lngDeg < 180; lngDeg += 30) {
          const lng = lngDeg * RAD;
          let drawing = false;
          ctx.beginPath();
          for (let s = 0; s <= 64; s++) {
            const a = (s / 64) * Math.PI * 2;
            vec.set(Math.cos(a) * Math.sin(lng), Math.sin(a), Math.cos(a) * Math.cos(lng)).applyMatrix3(turn);
            if (vec.z > 0) {
              const px = cx + vec.x * rPx;
              const py = cy - vec.y * rPx;
              if (!drawing) {
                ctx.moveTo(px, py);
                drawing = true;
              } else {
                ctx.lineTo(px, py);
              }
            } else {
              drawing = false;
            }
          }
          ctx.stroke();
        }

        // Land dots
        for (let i = 0; i < landPoints.length; i++) {
          vec.set(landPoints[i][0], landPoints[i][1], landPoints[i][2]).applyMatrix3(turn);
          if (vec.z <= 0.02) continue;
          const alpha = 0.25 + vec.z * 0.65;
          ctx.fillStyle = `rgba(${inkHex}, ${alpha.toFixed(2)})`;
          ctx.fillRect(cx + vec.x * rPx - 1, cy - vec.y * rPx - 1, 2, 2);
        }

        // Arcs from active location
        const origin = places[activeRef.current];
        if (origin) {
          const start = new THREE.Vector3(...toPoint(origin.lat * RAD, origin.lng * RAD));
          places.forEach((loc, idx) => {
            if (idx === activeRef.current) return;
            vEnd.set(...toPoint(loc.lat * RAD, loc.lng * RAD));
            const lift = 0.06 + start.distanceTo(vEnd) * 0.16;
            const isRoute = idx === prevRef.current;
            ctx.strokeStyle = isRoute ? `rgba(${accentRgb}, 0.85)` : `rgba(${accentRgb}, 0.42)`;
            ctx.lineWidth = isRoute ? 1.8 : 1.1;
            let drawing = false;
            ctx.beginPath();
            for (let s = 0; s <= 32; s++) {
              const t = s / 32;
              vMid.copy(start).lerp(vEnd, t).normalize().multiplyScalar(1 + Math.sin(t * Math.PI) * lift).applyMatrix3(turn);
              if (vMid.z > -0.04) {
                const px = cx + vMid.x * rPx;
                const py = cy - vMid.y * rPx;
                if (!drawing) {
                  ctx.moveTo(px, py);
                  drawing = true;
                } else {
                  ctx.lineTo(px, py);
                }
              } else {
                drawing = false;
              }
            }
            ctx.stroke();
          });
        }

        // Pulsing rings on visible locations
        places.forEach((_, idx) => {
          vec.copy(placeVectors[idx]).applyMatrix3(turn);
          if (vec.z <= 0.02) return;
          const wave = (animTime * 0.48 + idx * 0.37) % 1;
          const px = cx + vec.x * rPx;
          const py = cy - vec.y * rPx;
          ctx.strokeStyle = `rgba(${accentRgb}, ${(1 - wave) * 0.65})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(px, py, 5 + wave * 18, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = accentHex;
          ctx.beginPath();
          ctx.arc(px, py, idx === activeRef.current ? 4.5 : 3, 0, Math.PI * 2);
          ctx.fill();
        });

        updatePins(rPx);
      };

      controllerRef.current = {
        flyTo: (index: number, immediate = false) => {
          beginFly(index, immediate);
          stepMotion(performance.now());
          renderFrame();
          scheduleFrame();
        },
      };

      const sizes = new ResizeObserver(resize);
      sizes.observe(host);
      resize();

      cleanupRenderer = () => {
        sizes.disconnect();
        canvas.remove();
      };
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) scheduleFrame();
    });
    observer.observe(host);

    if (!calm) {
      spin -= 0.55;
      tilt = THREE.MathUtils.clamp(tilt - 0.14, -MAX_TILT, MAX_TILT);
      controllerRef.current?.flyTo(activeRef.current, false);
    } else {
      controllerRef.current?.flyTo(activeRef.current, true);
    }
    scheduleFrame();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      observer.disconnect();
      controllerRef.current = null;
      host.removeEventListener("pointerdown", onDown);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerup", onUp);
      host.removeEventListener("pointercancel", onUp);
      host.removeEventListener("lostpointercapture", onLost);
      cleanupRenderer();
    };
  }, [key, mode]);

  useEffect(() => {
    if (active === shown) return;
    const t = window.setTimeout(() => setShown(active), 180);
    return () => window.clearTimeout(t);
  }, [active, shown]);

  const onTabKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + count) % count;
    selectLocation(next);
    (tabsRef.current?.children[next] as HTMLElement | undefined)?.focus();
  };

  const current = locations[shown] ?? locations[0];
  if (!current) return null;

  return (
    <section ref={wrapRef} aria-label={ariaLabel} className={cn("relative overflow-hidden py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2.5rem,5vw,4rem)]">
        {(title || description) && (
          <div className="mx-auto flex max-w-[46rem] flex-col items-center gap-[1rem] text-center">
            {title && (
              <MaskedLineReveal
                tag="h2"
                text={title}
                from="110%"
                duration={0.6}
                stagger={0.04}
                ease={[0.16, 1, 0.3, 1]}
                className="text-balance text-center text-[length:var(--text-h1)] leading-[1.1] text-white [overflow-wrap:anywhere]"
              />
            )}
            {description && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.7, ease: kit.ease, delay: 0.1 }}
                className="max-w-[38rem] text-pretty text-[length:var(--text-body)] leading-[1.5] text-muted-foreground"
              >
                {description}
              </motion.p>
            )}
          </div>
        )}

        <motion.div
          initial={reduce ? false : { opacity: 0, y: kit.distance }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.8, ease: kit.ease }}
          className="glass-panel flex w-full flex-col overflow-hidden text-foreground min-[992px]:grid min-[992px]:min-h-[min(82svh,44rem)] min-[992px]:grid-cols-[5fr_7fr]"
        >
          <div className="flex flex-col items-start gap-[clamp(1.75rem,3vw,2.5rem)] p-[clamp(1.5rem,3.4vw,3rem)]">
            {count > 1 && (
              <div
                ref={tabsRef}
                role="tablist"
                aria-label={ariaLabel}
                onKeyDown={onTabKey}
                className="flex w-full flex-wrap gap-1.5 rounded-[var(--radius-card)] border border-white/15 bg-black/45 p-1.5 backdrop-blur-xl"
              >
                {locations.map((l, i) => (
                  <button
                    key={`${l.title}-${i}`}
                    type="button"
                    role="tab"
                    id={`${uid}-tab-${i}`}
                    aria-selected={i === active}
                    aria-controls={`${uid}-panel`}
                    tabIndex={i === active ? 0 : -1}
                    onClick={() => selectLocation(i)}
                    className="cursor-pointer rounded-full px-3 py-1.5 text-[length:var(--text-small)] font-medium leading-none text-muted-foreground transition-[background-color,color,box-shadow] duration-300 hover:text-white aria-selected:bg-accent aria-selected:text-accent-foreground aria-selected:shadow-[0_0_16px_rgba(57,255,20,0.65)]"
                  >
                    {l.title}
                  </button>
                ))}
              </div>
            )}

            <div
              id={`${uid}-panel`}
              role={count > 1 ? "tabpanel" : undefined}
              aria-labelledby={count > 1 ? `${uid}-tab-${active}` : undefined}
              aria-live="polite"
              className={cn(
                "my-auto flex w-full flex-col items-start transition-opacity duration-200",
                active === shown ? "opacity-100" : "opacity-0",
              )}
            >
              <p className="inline-flex w-fit items-center rounded-full border border-accent/35 bg-accent/10 px-3 py-1 text-[length:var(--text-small)] leading-[1.2] text-accent backdrop-blur-md">
                {current.label}
              </p>
              <h3 className="neon-text-glow mt-4 text-balance text-[length:var(--text-h3)] leading-[1.05] text-white [overflow-wrap:anywhere]">
                {current.title}
              </h3>
              {!!current.lines?.length && (
                <div className="mt-4 flex flex-col gap-1">
                  {current.lines.map((line) => (
                    <p key={line} className="text-pretty text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
                      {line}
                    </p>
                  ))}
                </div>
              )}
              {!!current.rows?.length && (
                <dl className="mt-7 grid w-full grid-cols-[6rem_minmax(0,1fr)] gap-x-5 gap-y-3 border-t border-white/15 pt-6 text-[length:var(--text-small)]">
                  {current.rows.map((r) => (
                    <div key={r.label} className="contents">
                      <dt className="text-muted-foreground">{r.label}</dt>
                      <dd className="min-w-0 break-words text-white">{r.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>

            <div className="flex w-full flex-wrap items-center gap-3 pt-2">
              <a
                href={current.href ?? directionsUrl(current)}
                target="_blank"
                rel="noreferrer"
                className="btn-primary group"
              >
                <NickhoRollLabel text={linkLabel} />
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </a>
              {secondaryLink && (
                <a
                  href={secondaryLink.href}
                  {...(secondaryLink.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="btn-secondary group"
                >
                  <NickhoRollLabel text={secondaryLink.text} />
                </a>
              )}
            </div>
          </div>

          <div className="relative aspect-square min-h-[22rem] w-full overflow-hidden border-t border-white/15 bg-[radial-gradient(circle_at_50%_50%,rgba(57,255,20,0.18)_0%,rgba(57,255,20,0.04)_44%,rgba(0,0,0,0.45)_76%)] min-[992px]:aspect-auto min-[992px]:h-full min-[992px]:min-h-[min(82svh,44rem)] min-[992px]:border-l min-[992px]:border-t-0">
            <div
              ref={stageRef}
              role="img"
              aria-label={ariaLabel}
              className="relative size-full cursor-grab select-none touch-pan-y active:cursor-grabbing"
            >
              {locations.map((loc, i) => {
                const isSelected = i === active;
                return (
                  <button
                    key={`${loc.title}-${i}`}
                    ref={(node) => {
                      pinRefs.current[i] = node;
                    }}
                    type="button"
                    aria-label={loc.title}
                    aria-pressed={isSelected}
                    data-active={String(isSelected)}
                    onClick={() => selectLocation(i)}
                    className={cn(
                      "absolute left-0 top-0 grid cursor-pointer place-items-center rounded-full border transition-[width,height,background-color,color,box-shadow,border-color] duration-300",
                      isSelected
                        ? "size-10 border-white/75 bg-accent text-accent-foreground shadow-[0_0_26px_rgba(57,255,20,0.95),0_0_0_6px_rgba(57,255,20,0.22)]"
                        : "size-6 border-accent/65 bg-black/70 text-accent/90 shadow-[0_0_12px_rgba(57,255,20,0.45)] backdrop-blur-md hover:border-white/70 hover:bg-accent hover:text-accent-foreground",
                    )}
                    style={{ opacity: 0, pointerEvents: "none" }}
                  >
                    <MapPin aria-hidden="true" className={isSelected ? "size-4.5" : "size-3"} strokeWidth={2.2} />
                  </button>
                );
              })}
            </div>
            <div className="pointer-events-none absolute inset-0 z-10 shadow-[inset_0_0_80px_rgba(0,0,0,0.55)]" aria-hidden="true" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GlobeLocation;
