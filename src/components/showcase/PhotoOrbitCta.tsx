"use client";

import { useEffect, useRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type PhotoOrbitImage = { imageSrc: string; imageAlt?: string };
type PhotoOrbitLink = { label: string; href: string };

export type PhotoOrbitCtaProps = {
  title: string;
  cta?: PhotoOrbitLink;
  secondaryCta?: PhotoOrbitLink;
  images: PhotoOrbitImage[];
  className?: string;
  ariaLabel?: string;
};

const SPEED = (Math.PI * 2) / 52;
const START = -Math.PI / 2;
const unit = (v: number) => Math.max(0, Math.min(1, v));
const easeOutQuad = (v: number) => 1 - (1 - v) * (1 - v);

const PhotoOrbitCta = ({ title, cta, secondaryCta, images, className, ariaLabel }: PhotoOrbitCtaProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const visualRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pausedRef = useRef(false);
  const syncRef = useRef<() => void>(() => {});

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = (value: boolean) => {
      pausedRef.current = value;
      syncRef.current();
    };
    apply(reduced.matches);
    const onChange = (e: MediaQueryListEvent) => apply(e.matches);
    reduced.addEventListener("change", onChange);
    return () => reduced.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const copy = copyRef.current;
    if (!section || !copy) return;
    const items = itemRefs.current.filter((el): el is HTMLDivElement => !!el);
    const visuals = visualRefs.current.filter((el): el is HTMLDivElement => !!el);
    const count = items.length;
    const mobile = window.matchMedia("(max-width: 879px)");
    let angle = START;
    let visible = false;
    let reveal = 0;
    let raf = 0;
    let entranceFrame = 0;
    let last = 0;

    const draw = () => {
      const size = items[0]?.offsetWidth ?? 0;
      const radius = mobile.matches
        ? Math.max(0, (section.clientWidth - size - 32) / 2)
        : Math.min(window.innerWidth * 0.28, 340) * 1.12;
      items.forEach((item, i) => {
        const a = angle + (i * Math.PI * 2) / count;
        item.style.transform = `translate3d(calc(-50% + ${Math.cos(a) * radius}px), calc(-50% + ${Math.sin(a) * radius}px), 0)`;
      });
    };

    const tick = (time: number) => {
      raf = 0;
      const dt = Math.min((time - last) / 1000 || 1 / 60, 0.05);
      last = time;
      if (!pausedRef.current && !document.hidden && visible && reveal > 0) {
        angle = (angle + SPEED * dt) % (Math.PI * 2);
        draw();
        request();
      }
    };

    const request = () => {
      if (!raf && !document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const entrances = () => {
      entranceFrame = 0;
      const vh = window.innerHeight;
      const top = section.getBoundingClientRect().top;
      const progress = pausedRef.current ? 1 : unit((vh * 0.9 - top) / (vh * 0.65));
      const copyP = easeOutQuad(unit(progress * 1.6));
      copy.style.opacity = String(copyP);
      copy.style.transform = `translate3d(0, ${32 * (1 - copyP)}px, 0)`;
      visuals.forEach((visual, i) => {
        const rank = (1 - Math.cos((i * Math.PI * 2) / count)) / 2;
        const p = easeOutQuad(unit(progress * 1.6 - rank * 0.55));
        visual.style.opacity = String(p);
        visual.style.filter = p >= 1 ? "none" : `blur(${20 * (1 - p)}px)`;
        visual.style.transform = `perspective(700px) rotateX(${10 * (1 - p)}deg) scale(${0.82 + 0.18 * p})`;
      });
      reveal = progress;
      if (progress === 0) {
        angle = START;
        draw();
      } else request();
    };

    const schedule = () => {
      if (!entranceFrame) entranceFrame = requestAnimationFrame(entrances);
    };
    const onResize = () => {
      draw();
      schedule();
    };

    syncRef.current = () => {
      schedule();
      request();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      request();
    });
    io.observe(section);

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else request();
    };

    draw();
    entrances();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    document.fonts?.ready.then(schedule);

    return () => {
      syncRef.current = () => {};
      io.disconnect();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(entranceFrame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [images.length]);

  if (images.length === 0) return null;

  return (
    <div className={cn("relative isolate w-full overflow-hidden bg-transparent text-foreground", className)}>
      <section
        ref={sectionRef}
        aria-label={ariaLabel ?? title}
        className="relative flex min-h-[620px] items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(57,255,20,0.14)_0,transparent_62%)] lg:min-h-[820px]"
      >
        <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-0 w-0">
          {images.map((image, i) => (
            <div
              key={`${image.imageSrc}-${i}`}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              className="absolute left-0 top-0 size-[68px] will-change-transform lg:size-[112px]"
            >
              <div
                ref={(el) => {
                  visualRefs.current[i] = el;
                }}
                className="size-full overflow-hidden rounded-full border border-accent/45 opacity-0 shadow-[0_12px_30px_rgba(0,0,0,0.85),0_0_24px_rgba(57,255,20,0.3)]"
              >
                <Media src={image.imageSrc} alt={image.imageAlt ?? ""} loading="lazy" decoding="async" draggable={false} className="size-full object-cover object-top" />
              </div>
            </div>
          ))}
        </div>
        <div ref={copyRef} className="glass-panel relative z-[2] mx-4 flex max-w-[36rem] flex-col items-center px-[clamp(1.75rem,4vw,3.25rem)] py-[clamp(2.25rem,4vw,3.25rem)] text-center opacity-0">
          <h2 className="neon-text-glow text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] leading-[1.08] text-white">
            {title}
          </h2>
          {(cta || secondaryCta) && (
            <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-center">
              {cta && (
                <a
                  href={cta.href}
                  {...(cta.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="btn-primary group"
                >
                  <NickhoRollLabel text={cta.label} />
                </a>
              )}
              {secondaryCta && (
                <a
                  href={secondaryCta.href}
                  {...(secondaryCta.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="btn-secondary group"
                >
                  <NickhoRollLabel text={secondaryCta.label} />
                </a>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default PhotoOrbitCta;
