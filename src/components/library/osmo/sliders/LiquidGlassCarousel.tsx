"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import Media from "@/components/kit/Media";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SLIDE_EASE = CustomEase.create("liquid-glass-3d", "M0,0 C0.22,0.08 0,1 1,1");

export type LiquidGlassItem = {
  imageSrc: string;
  imageAlt?: string;
  imagePosition?: string;
  title: string;
  subtitle?: string;
  href?: string;
};

type LiquidGlassCarouselProps = {
  title?: string;
  items: LiquidGlassItem[];
  wheel?: "horizontal" | "all" | "off";
  lensColor?: string;
  ariaLabel?: string;
  className?: string;
};

const wrap = (value: number, size: number) => ((value % size) + size) % size;

const RollDigits = ({ value }: { value: string }) => (
  <div aria-hidden="true" className="flex leading-none">
    {value.split("").map((digit, index) => (
      <div key={`${index}-${digit}`} className="h-[1em] overflow-hidden">
        <motion.div
          animate={{ y: `${-Number(digit)}em` }}
          transition={{ duration: 0.55, ease: [0.215, 0.61, 0.355, 1] }}
          className="flex flex-col"
        >
          {Array.from({ length: 10 }, (_, n) => (
            <div key={n} className="h-[1em]">
              {n}
            </div>
          ))}
        </motion.div>
      </div>
    ))}
  </div>
);

const LiquidGlassCarousel = ({
  title,
  items,
  wheel = "horizontal",
  lensColor,
  ariaLabel,
  className,
}: LiquidGlassCarouselProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const glareRefs = useRef<(HTMLDivElement | null)[]>([]);
  const captionRef = useRef<HTMLDivElement>(null);
  const goRef = useRef<(step: number) => void>(() => {});
  const goToRef = useRef<(index: number) => void>(() => {});
  const [active, setActive] = useState(0);
  const reduce = Boolean(useReducedMotion());

  const total = items.length;
  const accentTone = lensColor ?? "var(--accent)";

  useEffect(() => {
    const stage = stageRef.current;
    const els = cardRefs.current.slice(0, total).filter((el): el is HTMLDivElement => Boolean(el));
    if (!stage || !els.length) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { pos: 0 };
    const tilt = { rx: 0, ry: 0, gx: 50, gy: 30 };
    let target = 0;
    let shown = 0;
    let stageW = stage.clientWidth || 1000;
    let cardW = els[0].offsetWidth || 420;
    let mobile = stageW < 768;

    const drag = {
      on: false,
      pointerId: -1,
      x: 0,
      lx: 0,
      start: 0,
      lt: 0,
      v: 0,
      dist: 0,
    };

    const measure = () => {
      stageW = stage.clientWidth || 1000;
      cardW = els[0].offsetWidth || 420;
      mobile = stageW < 768;
    };

    const render = () => {
      const half = total / 2;
      const spreadX = mobile ? cardW * 0.72 : cardW * 0.78;
      const depthStep = mobile ? 115 : 155;
      const angleStep = mobile ? 26 : 30;
      const maxVisible = mobile ? 2.15 : 2.95;

      els.forEach((el, i) => {
        let offset = wrap(i - state.pos, total);
        if (offset > half) offset -= total;
        const abs = Math.abs(offset);
        const sign = offset === 0 ? 0 : offset > 0 ? 1 : -1;

        const isCenter = abs < 0.5;
        const curveX =
          sign * (Math.sin(Math.min(abs, 3) * 0.72) * spreadX * 1.18 + Math.max(0, abs - 1) * spreadX * 0.24);
        const z = (isCenter ? 32 * (1 - abs * 2) : 0) - Math.pow(abs, 1.18) * depthStep;
        const rotateY = -sign * Math.min(abs * angleStep, 58) + (isCenter && !prefersReduced ? tilt.ry * (1 - abs * 2) : 0);
        const rotateX = isCenter && !prefersReduced ? tilt.rx * (1 - abs * 2) : 0;
        const y = Math.pow(abs, 1.25) * (mobile ? 10 : 16);
        const scale = Math.max(0.68, 1 - abs * (mobile ? 0.14 : 0.12));
        const visibilityFade = Math.min(Math.max((maxVisible - abs) / 0.85, 0), 1);

        el.style.transform = `translate3d(${curveX.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateY(${rotateY.toFixed(2)}deg) rotateX(${rotateX.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = visibilityFade.toFixed(3);
        el.style.visibility = visibilityFade > 0.01 ? "visible" : "hidden";
        el.style.zIndex = String(100 - Math.round(abs * 15));
        el.style.setProperty("--glass-focus", Math.max(0, 1 - abs).toFixed(3));
        el.style.setProperty("--glass-dim", Math.min(0.62, abs * 0.28).toFixed(3));
        el.style.setProperty("--glass-blur", `${Math.min(2.6, Math.max(0, (abs - 0.55) * 1.35)).toFixed(2)}px`);

        const glare = glareRefs.current[i];
        if (glare) {
          const gx = isCenter ? tilt.gx : 50 - sign * 28;
          const gy = isCenter ? tilt.gy : 24;
          glare.style.background = `radial-gradient(ellipse 72% 58% at ${gx.toFixed(1)}% ${gy.toFixed(1)}%, rgba(255,255,255,${(isCenter ? 0.34 : 0.16).toFixed(2)}) 0%, rgba(255,255,255,0.06) 36%, transparent 72%)`;
        }
      });

      const current = wrap(Math.round(state.pos), total);
      if (current !== shown) {
        shown = current;
        setActive(current);
      }
    };

    const tweenTo = (next: number, duration: number) => {
      target = next;
      gsap.killTweensOf(state);
      gsap.to(state, {
        pos: next,
        duration: prefersReduced ? 0 : duration,
        ease: SLIDE_EASE,
        onUpdate: render,
      });
    };

    goRef.current = (step) => {
      const base = drag.on ? Math.round(state.pos) : target;
      tweenTo(base + step, 0.92);
    };

    goToRef.current = (index) => {
      const base = drag.on ? Math.round(state.pos) : target;
      let delta = wrap(index - base, total);
      if (delta > total / 2) delta -= total;
      tweenTo(base + delta, 0.95);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      gsap.killTweensOf(state);
      gsap.to(tilt, { rx: 0, ry: 0, gx: 50, gy: 30, duration: 0.25, ease: "power2.out", overwrite: "auto" });
      drag.on = true;
      drag.pointerId = e.pointerId;
      drag.x = e.clientX;
      drag.lx = e.clientX;
      drag.start = state.pos;
      drag.lt = performance.now();
      drag.v = 0;
      drag.dist = 0;
      stage.dataset.dragging = "true";
      try {
        stage.setPointerCapture(e.pointerId);
      } catch {
        drag.pointerId = -1;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      if (!drag.on && !prefersReduced && e.pointerType === "mouse") {
        const nx = (e.clientX - rect.left) / Math.max(rect.width, 1);
        const ny = (e.clientY - rect.top) / Math.max(rect.height, 1);
        gsap.to(tilt, {
          ry: (nx - 0.5) * 14,
          rx: -(ny - 0.5) * 9,
          gx: nx * 100,
          gy: ny * 100,
          duration: 0.45,
          ease: "power3.out",
          overwrite: "auto",
          onUpdate: render,
        });
      }

      if (!drag.on || (drag.pointerId !== -1 && e.pointerId !== drag.pointerId)) return;
      const now = performance.now();
      const dt = Math.max(now - drag.lt, 1);
      const dx = e.clientX - drag.lx;
      drag.dist += Math.abs(dx);
      drag.v = drag.v * 0.55 + (dx / dt) * 0.45;
      drag.lx = e.clientX;
      drag.lt = now;
      state.pos = drag.start - (e.clientX - drag.x) / Math.max(cardW * 0.9, 220);
      render();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!drag.on) return;
      if (drag.pointerId !== -1 && e.pointerId !== drag.pointerId) return;
      if (drag.pointerId !== -1 && stage.hasPointerCapture(drag.pointerId)) {
        stage.releasePointerCapture(drag.pointerId);
      }
      drag.on = false;
      drag.pointerId = -1;
      stage.dataset.dragging = "false";

      if (drag.dist <= 8) {
        const clickedCard = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-glass-index]");
        if (clickedCard) {
          const idx = Number(clickedCard.dataset.glassIndex);
          if (Number.isFinite(idx)) {
            if (idx !== shown) {
              goToRef.current(idx);
            } else {
              const link = items[idx]?.href;
              if (link) {
                if (/^https?:/i.test(link)) {
                  window.open(link, "_blank", "noopener,noreferrer");
                } else {
                  window.location.href = link;
                }
              }
            }
            return;
          }
        }
      }

      const fling = performance.now() - drag.lt < 110 ? (-drag.v * 250) / Math.max(cardW * 0.9, 220) : 0;
      const next = Math.round(state.pos + Math.max(Math.min(fling, 2.5), -2.5));
      tweenTo(next, 0.85);
    };

    const onPointerLeave = () => {
      if (prefersReduced) return;
      gsap.to(tilt, {
        rx: 0,
        ry: 0,
        gx: 50,
        gy: 30,
        duration: 0.7,
        ease: "power3.out",
        overwrite: "auto",
        onUpdate: render,
      });
    };

    const onWheel = (e: WheelEvent) => {
      if (wheel === "off") return;
      const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (wheel === "horizontal" && !sideways) return;
      e.preventDefault();
      const delta = (sideways ? e.deltaX : e.deltaY) / 420;
      state.pos += delta;
      target = Math.round(state.pos);
      render();
      gsap.killTweensOf(state);
      gsap.to(state, {
        pos: target,
        duration: prefersReduced ? 0 : 0.7,
        delay: 0.14,
        ease: SLIDE_EASE,
        onUpdate: render,
      });
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goRef.current(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goRef.current(1);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      measure();
      render();
    });

    measure();
    render();
    resizeObserver.observe(stage);
    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerup", onPointerUp);
    stage.addEventListener("pointercancel", onPointerUp);
    stage.addEventListener("pointerleave", onPointerLeave);
    stage.addEventListener("wheel", onWheel, { passive: false });
    stage.addEventListener("keydown", onKeyDown);

    return () => {
      resizeObserver.disconnect();
      gsap.killTweensOf(state);
      gsap.killTweensOf(tilt);
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerup", onPointerUp);
      stage.removeEventListener("pointercancel", onPointerUp);
      stage.removeEventListener("pointerleave", onPointerLeave);
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("keydown", onKeyDown);
    };
  }, [total, wheel, items]);

  useEffect(() => {
    const el = captionRef.current;
    if (!el || reduce) return;
    const tween = gsap.fromTo(
      el,
      { yPercent: 22, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1, duration: 0.42, ease: "power3.out" },
    );
    return () => {
      tween.kill();
    };
  }, [active, reduce]);

  const current = items[active] ?? items[0];
  const width = Math.max(2, String(items.length).length);

  return (
    <section
      ref={sectionRef}
      data-surface="deep"
      aria-roledescription="carousel"
      aria-label={ariaLabel ?? title ?? "Galería"}
      className={cn(
        "relative flex w-full flex-col overflow-x-clip bg-black/50 py-[var(--section-space)] text-white",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          background: `radial-gradient(ellipse 68% 48% at 50% 52%, color-mix(in srgb, ${accentTone} 16%, transparent) 0%, transparent 72%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="glass-ring-3d left-1/2 top-[52%] h-[clamp(14rem,30vw,28rem)] w-[clamp(22rem,58vw,54rem)] -translate-x-1/2 -translate-y-1/2 opacity-30"
      />
      <div
        aria-hidden="true"
        className="glass-orb left-[10%] top-[24%] hidden size-[clamp(4.5rem,7vw,7rem)] opacity-55 lg:block"
      />
      <div
        aria-hidden="true"
        className="glass-orb right-[11%] top-[62%] hidden size-[clamp(5rem,8vw,8.5rem)] opacity-45 lg:block"
      />

      {title && (
        <div className="relative z-10 mx-auto w-[var(--container)] pb-[clamp(2rem,4vw,3.5rem)]">
          <MaskedLineReveal
            tag="h2"
            text={title}
            duration={0.6}
            stagger={0.04}
            ease={EXPO_OUT}
            className="mx-auto max-w-[16em] text-balance text-center text-[length:var(--text-h1)] leading-[1.1] [overflow-wrap:anywhere]"
          />
        </div>
      )}

      <div
        ref={stageRef}
        tabIndex={0}
        data-dragging="false"
        aria-label="Carrusel de fotos en 3D"
        className="relative z-10 grid h-[clamp(22rem,50svh,34rem)] w-full cursor-grab touch-pan-y select-none place-items-center outline-none focus-visible:ring-1 focus-visible:ring-accent/60 data-[dragging=true]:cursor-grabbing [perspective:1400px] [transform-style:preserve-3d]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[3%] left-1/2 h-[clamp(2.25rem,5vw,4rem)] w-[min(86vw,52rem)] -translate-x-1/2 rounded-full blur-2xl"
          style={{
            background: `radial-gradient(ellipse at center, color-mix(in srgb, ${accentTone} 36%, transparent) 0%, color-mix(in srgb, white 12%, transparent) 38%, transparent 74%)`,
          }}
        />

        {items.map((item, i) => {
          const isActive = i === active;
          return (
            <div
              key={`${item.title}-${item.imageSrc}`}
              ref={(node) => {
                cardRefs.current[i] = node;
              }}
              data-glass-index={i}
              aria-hidden={!isActive}
              className="group relative w-[min(76vw,21rem)] cursor-pointer will-change-transform [grid-area:1/1] [transform-style:preserve-3d] md:w-[clamp(22rem,36vw,32rem)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[var(--radius-card)] border border-white/25 bg-white/[0.04]"
                style={{
                  transform: "translateZ(-18px)",
                  boxShadow: `0 28px 65px -16px rgba(0, 0, 0, 0.92), 0 0 36px -14px color-mix(in srgb, ${accentTone} calc(var(--glass-focus, 0) * 58%), transparent)`,
                }}
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[2px] rounded-[calc(var(--radius-card)-2px)] border border-white/18 bg-white/[0.03]"
                style={{
                  transform: "translateZ(-9px)",
                }}
              />

              <div
                className="relative overflow-hidden rounded-[var(--radius-card)] p-[clamp(0.55rem,1vw,0.85rem)] backdrop-blur-2xl"
                style={{
                  background: `linear-gradient(148deg, rgba(255,255,255,0.24) 0%, color-mix(in srgb, ${accentTone} 11%, rgba(255,255,255,0.06)) 34%, rgba(8,16,10,0.48) 72%, color-mix(in srgb, ${accentTone} 16%, rgba(0,0,0,0.62)) 100%)`,
                  border: `1px solid color-mix(in srgb, ${accentTone} calc(var(--glass-focus, 0) * 55% + 14%), rgba(255,255,255,0.38))`,
                  boxShadow: `inset 0 1px 1px rgba(255,255,255,0.66), inset 1px 0 0 rgba(255,255,255,0.28), inset 0 -1px 2px color-mix(in srgb, ${accentTone} 52%, transparent), inset 0 0 28px rgba(255,255,255,0.09), 0 26px 64px -18px rgba(0,0,0,0.95), 0 0 42px -10px color-mix(in srgb, ${accentTone} calc(var(--glass-focus, 0) * 52%), transparent)`,
                }}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] border border-white/25 bg-black/50">
                  <Media
                    src={item.imageSrc}
                    alt={item.imageAlt ?? item.title}
                    draggable={false}
                    decoding="async"
                    loading={i < 3 ? "eager" : "lazy"}
                    className="pointer-events-none block h-full w-full object-cover object-[50%_24%] transition-transform duration-700 ease-out"
                    style={{
                      filter: "blur(var(--glass-blur, 0px))",
                      ...(item.imagePosition ? { objectPosition: item.imagePosition } : {}),
                    }}
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-black"
                    style={{ opacity: "var(--glass-dim, 0)" }}
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(128deg, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.06) 22%, transparent 46%, transparent 72%, rgba(255,255,255,0.14) 100%)",
                      boxShadow: "inset 0 1px 1px rgba(255,255,255,0.5), inset 0 -1px 1px rgba(255,255,255,0.16)",
                    }}
                  />

                  <div
                    ref={(node) => {
                      glareRefs.current[i] = node;
                    }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 mix-blend-screen"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 8%, rgba(255,255,255,0.78) 50%, transparent 92%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
                  style={{
                    background: `linear-gradient(90deg, transparent 10%, color-mix(in srgb, ${accentTone} 75%, white 15%) 50%, transparent 90%)`,
                    opacity: "calc(0.35 + var(--glass-focus, 0) * 0.65)",
                  }}
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[5%] right-[5%] top-[calc(100%+0.45rem)] h-[18%] overflow-hidden rounded-[var(--radius-image)]"
                style={{
                  opacity: "calc(var(--glass-focus, 0) * 0.28 + 0.06)",
                  transform: "scaleY(-1)",
                  WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 82%)",
                  maskImage: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 82%)",
                }}
              >
                <Media
                  src={item.imageSrc}
                  alt=""
                  draggable={false}
                  decoding="async"
                  className="h-full w-full object-cover object-bottom blur-[2px]"
                />
              </div>
            </div>
          );
        })}
      </div>

      {items.length > 1 && (
        <div
          aria-label="Seleccionar foto"
          className="relative z-10 mx-auto mt-[clamp(2.5rem,4.5vw,3.5rem)] flex items-center justify-center gap-2"
        >
          {items.map((item, i) => {
            const selected = i === active;
            return (
              <button
                key={`${item.title}-dot-${i}`}
                type="button"
                aria-label={`${i + 1}. ${item.title}`}
                aria-current={selected ? true : undefined}
                onClick={() => goToRef.current(i)}
                className={cn(
                  "h-2 cursor-pointer rounded-full border transition-all duration-300 backdrop-blur-md",
                  selected
                    ? "w-8 border-white/60"
                    : "w-2 border-white/25 bg-white/15 hover:border-white/50 hover:bg-white/35",
                )}
                style={
                  selected
                    ? {
                        backgroundColor: accentTone,
                        boxShadow: `0 0 14px color-mix(in srgb, ${accentTone} 75%, transparent)`,
                      }
                    : undefined
                }
              />
            );
          })}
        </div>
      )}

      {current && (
        <div className="relative z-10 mx-auto mt-[clamp(1.25rem,2.4vw,1.85rem)] w-[var(--container)]">
          <div className="glass-panel flex flex-wrap items-end justify-between gap-x-8 gap-y-6 px-[clamp(1.25rem,2.8vw,2.25rem)] py-[clamp(1.1rem,2.2vw,1.6rem)]">
            <div ref={captionRef} aria-live="polite" className="flex min-w-0 flex-col gap-1">
              <h3 className="neon-text-glow text-[length:var(--text-h3)] leading-[1.1] text-white [overflow-wrap:anywhere]">
                {current.title}
              </h3>
              {current.subtitle && (
                <p className="text-[length:var(--text-small)] leading-[1.4] text-white/75 [overflow-wrap:anywhere]">
                  {current.subtitle}
                </p>
              )}
            </div>
            {items.length > 1 && (
              <div className="flex items-center gap-[clamp(1rem,2.5vw,2rem)]">
                <div className="flex items-center gap-3">
                  <div aria-hidden="true" className="grid size-[1.1rem] grid-cols-2 grid-rows-2">
                    <div className="bg-accent shadow-[0_0_12px_rgba(57,255,20,0.8)]" />
                    <div />
                    <div />
                    <div className="bg-accent shadow-[0_0_12px_rgba(57,255,20,0.8)]" />
                  </div>
                  <div
                    aria-hidden="true"
                    className="flex font-serif text-[length:var(--text-h3)] uppercase tabular-nums [font-weight:var(--heading-weight)]"
                  >
                    <RollDigits value={String(active + 1).padStart(width, "0")} />
                    <div className="h-[1em] leading-none">/</div>
                    <RollDigits value={String(items.length).padStart(width, "0")} />
                  </div>
                  <p aria-live="polite" className="sr-only">
                    {`${active + 1} / ${items.length}`}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    aria-label="Imagen anterior"
                    onClick={() => goRef.current(-1)}
                    className="btn-secondary min-w-[3rem]"
                  >
                    «
                  </button>
                  <button
                    type="button"
                    aria-label="Siguiente imagen"
                    onClick={() => goRef.current(1)}
                    className="btn-primary min-w-[3rem]"
                  >
                    »
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default LiquidGlassCarousel;
