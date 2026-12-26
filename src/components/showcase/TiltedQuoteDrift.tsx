"use client";

import { useEffect, useRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useFullBleed } from "@/components/kit/useFullBleed";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type TiltedQuote = {
  quote: string;
  name: string;
  role?: string;
  tone?: "solid" | "glass";
};

export type TiltedQuoteDriftProps = {
  items: TiltedQuote[];
  title?: string;
  titleAccent?: string;
  ariaLabel?: string;
  className?: string;
};

const MIN_CARDS = 14;
const OVERLAP = 0.68;
const LERPS = [0.09, 0.1, 0.11];

const QuoteMark = ({ className }: { className: string }) => (
  <svg viewBox="0 0 24 20" aria-hidden className={className} fill="currentColor">
    <path d="M1 1h9v8.5C10 15 7.5 18.5 2.5 19.5L1.6 17c2.6-1 4-2.9 4.2-5.5H1Z M14 1h9v8.5c0 5.5-2.5 9-7.5 10L14.6 17c2.6-1 4-2.9 4.2-5.5H14Z" />
  </svg>
);

const tilt = (i: number) => (2 + ((i * 37) % 28) / 10) * (i % 2 === 0 ? -1 : 1);

const TiltedQuoteDrift = ({
  items,
  title = "En sus",
  titleAccent = "palabras",
  ariaLabel = "Citas",
  className,
}: TiltedQuoteDriftProps) => {
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const cards: TiltedQuote[] = [];
  if (items.length) while (cards.length < Math.max(MIN_CARDS, items.length)) cards.push(items[cards.length % items.length]);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const els = Array.from(track.children) as HTMLElement[];
    if (!els.length) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let step = 0;
    let cardW = 0;
    let total = 0;
    let mult = 2;
    let target = 0;
    const lerped = [0, 0, 0];
    let active = false;
    let dragging = false;
    let dragBase = 0;
    let downX = 0;
    let raf = 0;
    let last = performance.now();

    const render = () => {
      const lag = reduce ? 0 : (lerped[0] - target) * 0.03;
      const wobble = Math.sign(lag) * 10 * (1 - Math.exp(-Math.abs(lag) / 10));
      els.forEach((el, i) => {
        const raw = i * step - lerped[i % 3] + cardW;
        const x = (((raw % total) + total) % total) - cardW;
        el.style.transform = `translate3d(${x}px, 0, 0) rotate(${tilt(i) + wobble}deg)`;
      });
    };

    const measure = () => {
      cardW = els[0].offsetWidth;
      step = cardW * OVERLAP;
      total = step * els.length;
      mult = window.innerWidth < 650 ? 3.5 : 2;
      track.style.height = `${Math.max(...els.map((el) => el.offsetTop + el.offsetHeight)) + 24}px`;
      render();
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const ratio = Math.min((now - last) / (1000 / 60), 4);
      last = now;
      if (!active) return;
      if (!reduce && !dragging) target += 0.65 * ratio;
      LERPS.forEach((f, i) => {
        lerped[i] = reduce ? target : lerped[i] + (target - lerped[i]) * Math.min(f * ratio, 1);
      });
      render();
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      dragging = true;
      downX = e.clientX;
      dragBase = target + e.clientX * mult;
    };
    const onMove = (e: PointerEvent) => {
      if (dragging) target = dragBase - e.clientX * mult;
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      if (Math.abs(e.clientX - downX) >= 10 && step) target = Math.round(target / step) * step;
    };
    const onWheel = (e: WheelEvent) => {
      if (active) target += (e.deltaY + e.deltaX) * 0.45;
    };

    const io = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
    });
    io.observe(section);
    const ro = new ResizeObserver(measure);
    ro.observe(section);
    measure();

    section.addEventListener("pointerdown", onDown);
    section.addEventListener("pointermove", onMove);
    section.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      section.removeEventListener("pointerdown", onDown);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [cards.length]);

  return (
    <div ref={bleedRef} className="relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] w-[calc(100vw-var(--sbw,0px))] max-w-none">
      <section
        ref={sectionRef}
        aria-label={ariaLabel}
        className={cn("relative w-full cursor-grab touch-pan-y select-none overflow-hidden bg-transparent py-[var(--section-space)] active:cursor-grabbing", className)}
      >
        <h2 className="mx-auto text-balance px-[var(--gutter)] text-center text-[length:var(--text-h1)] leading-[1.04] text-white">
          {title}{" "}
          <em className="neon-text-glow not-italic text-accent">{titleAccent}</em>
        </h2>
        <div ref={trackRef} role="list" className="relative mt-[clamp(2.5rem,5svh,4rem)] w-full">
          {cards.map((item, i) => {
            const solid = (item.tone ?? (i % 2 === 0 ? "solid" : "glass")) === "solid";
            return (
              <figure
                key={`${item.name}-${item.quote}-${i}`}
                role="listitem"
                aria-hidden={i >= items.length || undefined}
                className={cn(
                  "absolute left-0 top-[1.25rem] flex w-[min(82vw,20rem)] origin-left flex-col items-center gap-4 rounded-[var(--radius-card)] border px-7 pb-9 pt-10 text-center will-change-transform even:top-[9.5rem] lg:w-[24rem] lg:px-9 lg:pb-11 lg:pt-12 lg:even:top-[11rem]",
                  solid
                    ? "border-white/55 bg-[linear-gradient(150deg,rgba(168,255,145,0.95)_0%,rgba(57,255,20,0.92)_55%,rgba(28,190,0,0.96)_100%)] text-black shadow-[inset_0_1px_2px_rgba(255,255,255,0.75),0_20px_48px_-14px_rgba(57,255,20,0.5)]"
                    : "glass-panel border-accent/45 text-white",
                )}
              >
                <QuoteMark className={cn("absolute right-5 top-4 h-4 w-auto lg:right-6 lg:top-5", solid ? "text-black/45" : "text-accent")} />
                <blockquote className={cn("font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase leading-[1.12]", solid ? "text-black" : "text-white")}>
                  <p>{item.quote}</p>
                </blockquote>
                <figcaption className="flex flex-col items-center gap-0.5">
                  <p className={cn("text-[length:var(--text-small)] font-bold uppercase tracking-[0.06em]", solid ? "text-black/85" : "text-accent")}>{item.name}</p>
                  {item.role && <p className={cn("text-[length:var(--text-small)]", solid ? "text-black/70" : "text-muted-foreground")}>{item.role}</p>}
                </figcaption>
                <QuoteMark className={cn("absolute bottom-4 left-5 h-4 w-auto rotate-180 lg:bottom-5 lg:left-6", solid ? "text-black/45" : "text-accent")} />
              </figure>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default TiltedQuoteDrift;
