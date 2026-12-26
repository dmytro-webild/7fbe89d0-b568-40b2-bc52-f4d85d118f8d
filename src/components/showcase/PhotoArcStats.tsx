"use client";

import { useEffect, useRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useFullBleed } from "@/components/kit/useFullBleed";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type PhotoArcStatsPhoto = {
  imageSrc: string;
  imageAlt?: string;
};

export type PhotoArcStatsItem = {
  value: string;
  label: string;
  detail?: string;
};

export type PhotoArcStatsProps = {
  stats: PhotoArcStatsItem[];
  photos: PhotoArcStatsPhoto[];
  className?: string;
  ariaLabel?: string;
};

const STEP = 0.26;

const PhotoArcStats = ({ stats, photos, className, ariaLabel = "Datos clave" }: PhotoArcStatsProps) => {
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const rootRef = useRef<HTMLElement>(null);
  const statRefs = useRef<(HTMLDivElement | null)[]>([]);
  const photoRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 880px)");
    const n = photos.length;
    let target = 0;
    let current = 0;
    let raf = 0;

    const measure = () => {
      const rect = root.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      target = span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 0;
    };

    const place = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const size = Math.min(260, Math.max(150, w * 0.16));
      const cx = w * 0.62;
      const cy = h * 0.5;
      const radius = w * 0.42;
      photoRefs.current.forEach((el, i) => {
        if (!el) return;
        const theta = (i + 1 - current * (n + 2.5)) * STEP;
        const x = cx - radius * Math.cos(theta) - size / 2;
        const y = cy + radius * Math.sin(theta) * 1.25 - size / 2;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${theta * 57.2958 * 0.8 - 6}deg)`;
      });
    };

    let visible = true;
    const tick = () => {
      if (!visible) {
        raf = requestAnimationFrame(tick);
        return;
      }
      measure();
      current += (target - current) * (reduced ? 1 : 0.12);
      if (Math.abs(target - current) < 0.0004) current = target;
      if (desktop.matches) place();
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          el.dataset.on = entry.isIntersecting ? "1" : "0";
        });
      },
      { rootMargin: "-42% 0px -42% 0px" },
    );
    statRefs.current.forEach((el) => el && io.observe(el));
    const vis = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    vis.observe(root);

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      vis.disconnect();
    };
  }, [photos.length]);

  if (!photos.length || !stats.length) return null;

  return (
    <div ref={bleedRef} className="relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] w-[calc(100vw-var(--sbw,0px))] max-w-none">
      <section
        ref={rootRef}
        aria-label={ariaLabel}
        className={cn("relative w-full bg-transparent text-foreground", className)}
      >
        <div className="pointer-events-none sticky top-0 hidden h-svh w-full overflow-hidden lg:block">
          <div className="absolute inset-0">
            {photos.map((photo, i) => (
              <div
                key={`${photo.imageSrc}-${i}`}
                ref={(el) => {
                  photoRefs.current[i] = el;
                }}
                className="glass-image-frame absolute left-0 top-0 will-change-transform"
              >
                <Media src={photo.imageSrc} alt={photo.imageAlt ?? ""} draggable={false} decoding="async" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex flex-col gap-[clamp(2.5rem,7svh,5rem)] px-[var(--gutter)] py-[var(--section-space)] lg:-mt-[100svh] lg:ml-auto lg:w-[46%] lg:gap-[16svh] lg:pl-0 lg:pr-[var(--gutter)] lg:py-[32svh]">
          <div className="grid grid-cols-3 gap-3 lg:hidden">
            {photos.slice(0, 3).map((photo, i) => (
              <div
                key={`${photo.imageSrc}-m-${i}`}
                className={cn("glass-image-frame aspect-square w-full", i === 0 && "-rotate-6", i === 1 && "rotate-3", i === 2 && "-rotate-3")}
              >
                <Media src={photo.imageSrc} alt={photo.imageAlt ?? ""} draggable={false} decoding="async" className="size-full object-cover" />
              </div>
            ))}
          </div>
          {stats.map((stat, i) => (
            <div
              key={`${stat.value}-${stat.label}`}
              ref={(el) => {
                statRefs.current[i] = el;
              }}
              data-on="0"
              className="glass-card flex flex-col gap-2 px-[clamp(1.25rem,3vw,2.5rem)] py-[clamp(1.25rem,2.6vw,2rem)] opacity-100 transition-colors duration-500 ease-[var(--ease-out)] lg:opacity-30 lg:scale-[0.95] lg:data-[on='1']:opacity-100 lg:data-[on='1']:scale-100 lg:data-[on='1']:border-accent/60"
            >
              <h2 className="neon-text-glow font-[family-name:var(--font-heading)] text-[clamp(3.25rem,7.5vw,6.25rem)] leading-[0.92] tracking-[-0.02em] text-accent tabular-nums">
                {stat.value}
              </h2>
              <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase leading-[1.08] text-white">
                {stat.label}
              </p>
              {stat.detail && (
                <p className="text-[length:var(--text-small)] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                  {stat.detail}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default PhotoArcStats;
