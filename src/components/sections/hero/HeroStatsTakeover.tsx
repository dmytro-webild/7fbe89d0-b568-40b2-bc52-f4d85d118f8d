import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useLenis } from "lenis/react";
import { ArrowRight } from "lucide-react";
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import NickhoOdometer from "@/components/kit/NickhoOdometer";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const expoOut = [0.16, 1, 0.3, 1] as const;
const expoInOut = [0.87, 0, 0.13, 1] as const;
const power3InOut = [0.65, 0, 0.35, 1] as const;
const power3Out = [0.215, 0.61, 0.355, 1] as const;

const LIGHT_STEP = 0.17;
const LIGHTS_OUT = 1.0;
const WIPE = 1.08;
const WIPE_DUR = 1.0;
const REVEAL = WIPE + WIPE_DUR * 0.45;
const TEXT_AT = 1.75;
const DONE_AT = 2.2;
const FADE_MS = 800;

type Button = { text: string; href: string };

type Stat = { value: string; label: string };

type TrainingBanner = { text: string; ctaText: string; href: string };

type HeroStatsTakeoverProps = {
  title: string;
  description?: string;
  stats?: Stat[];
  imageSrc: string;
  imageAlt?: string;
  highlight?: { label: string; value?: string; date?: string };
  primaryButton?: Button;
  secondaryButton?: Button;
  trainingBanner?: TrainingBanner;
  loader?: boolean;
  ariaLabel?: string;
  className?: string;
};

const pad = (value: number) => String(value).padStart(2, "0");

const HeroStatsTakeover = ({
  title,
  description,
  stats = [],
  imageSrc,
  imageAlt = "",
  highlight,
  primaryButton,
  secondaryButton,
  trainingBanner,
  loader = true,
  ariaLabel,
  className,
}: HeroStatsTakeoverProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const colourRef = useRef<HTMLImageElement>(null);
  const reduce = Boolean(useReducedMotion());
  const lenis = useLenis();
  const play = loader && !reduce;
  const [loading, setLoading] = useState(play);
  const [left, setLeft] = useState<string | null>(null);
  const count = useMotionValue(0);
  const countText = useTransform(count, (v) => pad(Math.round(v)));

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);

  const base = play ? REVEAL : 0;
  const textAt = play ? TEXT_AT : 0.25;

  const locked = loading && play;

  useEffect(() => {
    if (!play) return;
    const controls = animate(count, 100, { duration: LIGHTS_OUT - 0.1, ease: power3InOut, delay: 0.05 });
    const timer = window.setTimeout(() => setLoading(false), DONE_AT * 1000);
    return () => {
      controls.stop();
      window.clearTimeout(timer);
    };
  }, [play, count]);

  useEffect(() => {
    if (!locked) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      root.style.overflow = previous;
      lenis?.start();
    };
  }, [locked, lenis]);

  useEffect(() => {
    const target = highlight?.date ? new Date(highlight.date).getTime() : NaN;
    if (!Number.isFinite(target)) return;
    const tick = () => {
      const ms = target - Date.now();
      if (ms <= 0) {
        setLeft(null);
        return false;
      }
      const s = Math.floor(ms / 1000);
      setLeft(`${pad(Math.floor(s / 86400))}:${pad(Math.floor((s % 86400) / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`);
      return true;
    };
    if (!tick()) return;
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [highlight?.date]);

  useEffect(() => {
    const section = sectionRef.current;
    const layer = colourRef.current;
    if (!section || !layer || reduce) return;
    const query = window.matchMedia("(hover: hover) and (min-width: 880px)");
    let points: { x: number; y: number; t: number }[] = [];
    let frame = 0;
    const empty = "linear-gradient(transparent, transparent)";
    const paint = () => {
      const now = performance.now();
      points = points.filter((p) => now - p.t < FADE_MS);
      const mask = points.length
        ? points
            .map((p) => {
              const a = Math.round((1 - (now - p.t) / FADE_MS) * 100);
              return `radial-gradient(circle var(--brush) at ${p.x}px ${p.y}px, color-mix(in srgb, black ${a}%, transparent) 0%, transparent 100%)`;
            })
            .join(", ")
        : empty;
      layer.style.maskImage = mask;
      layer.style.webkitMaskImage = mask;
      frame = points.length ? requestAnimationFrame(paint) : 0;
    };
    const onMove = (event: PointerEvent) => {
      if (!query.matches || event.pointerType !== "mouse") return;
      const rect = layer.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const last = points[points.length - 1];
      const now = performance.now();
      if (last && Math.hypot(last.x - x, last.y - y) < 24 && now - last.t < 60) return;
      points.push({ x, y, t: now });
      if (points.length > 16) points.shift();
      if (!frame) frame = requestAnimationFrame(paint);
    };
    layer.style.maskImage = empty;
    layer.style.webkitMaskImage = empty;
    section.addEventListener("pointermove", onMove);
    return () => {
      section.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [reduce]);

  const rise = (delay: number) => ({
    initial: reduce ? false : { y: "110%" },
    animate: { y: "0%" },
    transition: { duration: 0.7, ease: expoOut, delay },
  });

  const words = title.split(/\s+/).filter(Boolean);
  const hasButtons = Boolean(primaryButton || secondaryButton);
  const shown = stats.slice(0, 3);

  const handleTrainingClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!trainingBanner || !trainingBanner.href.startsWith("#")) return;
    const target = document.querySelector<HTMLElement>(trainingBanner.href);
    if (!target) return;
    event.preventDefault();
    if (lenis) {
      lenis.scrollTo(target, { offset: 0, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.history.replaceState(null, "", trainingBanner.href);
  };

  return (
    <section
      ref={sectionRef}
      data-surface="deep"
      aria-label={ariaLabel || "Hero section"}
      className={cn("relative flex min-h-svh flex-col overflow-hidden bg-deep text-white lg:h-svh lg:min-h-[40rem]", className)}
    >
      <motion.div aria-hidden="true" style={reduce ? undefined : ({ y: photoY } as unknown as MotionStyle)} className="absolute inset-0">
        <motion.div
          initial={reduce ? false : { scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.3, ease: expoOut, delay: base }}
          className="relative size-full [--brush:clamp(9rem,15vw,15rem)]"
        >
          <Media src={imageSrc} alt="" decoding="async" fetchPriority="high" className="absolute inset-0 size-full object-cover object-[50%_28%] lg:brightness-[0.92] lg:grayscale" />
          <Media ref={colourRef} src={imageSrc} alt="" decoding="async" className="absolute inset-0 hidden size-full object-cover object-[50%_28%] lg:block" />
        </motion.div>
      </motion.div>
      {imageAlt && <p className="sr-only">{imageAlt}</p>}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_24%,rgba(57,255,20,0.22)_0%,transparent_42%),linear-gradient(90deg,rgb(0_0_0/0.78)_0%,rgb(0_0_0/0.34)_48%,rgb(0_0_0/0.72)_100%),linear-gradient(0deg,rgb(0_0_0/0.92)_0%,rgb(0_0_0/0.25)_42%,rgb(0_0_0/0.45)_100%)]"
      />
      <div aria-hidden="true" className="glass-ring-3d right-[8%] top-[18%] hidden size-[clamp(11rem,20vw,20rem)] opacity-60 lg:block" />
      <div aria-hidden="true" className="glass-orb right-[16%] top-[28%] hidden size-[clamp(5.5rem,9vw,9rem)] opacity-75 lg:block" />

      <div className="relative mx-auto flex w-[var(--container)] flex-1 flex-col gap-[clamp(1.5rem,4vh,2.5rem)] pb-[clamp(1.5rem,5vh,3rem)] pt-[clamp(5rem,12vh,7rem)]">
        <div className="flex-1" />

        <div className="relative flex flex-col gap-[2rem] lg:flex-row lg:items-end lg:justify-between">
          <div className="flex min-w-0 max-w-[36rem] flex-col gap-[clamp(1rem,2.4vh,1.5rem)]">
            <h1 aria-label={title} className="text-balance text-[clamp(3rem,1.8rem+4vw,6.5rem)] leading-[1] [overflow-wrap:anywhere]">
              <div aria-hidden="true">
                {words.map((word, i) => (
                  <div key={`${i}-${word}`} className="inline-block overflow-hidden align-top">
                    <motion.div {...rise(textAt + 0.2 + i * 0.05)} className="whitespace-pre">
                      {`${word}${i < words.length - 1 ? " " : ""}`}
                    </motion.div>
                  </div>
                ))}
              </div>
            </h1>
            {description && (
              <div className="overflow-hidden">
                <motion.p {...rise(textAt + 0.3)} className="text-pretty text-[length:var(--text-body)] leading-[1.4] text-white/85">
                  {description}
                </motion.p>
              </div>
            )}
            {hasButtons && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: "1rem" }}
                animate={{ opacity: 1, y: "0rem" }}
                transition={{ duration: 0.7, ease: expoOut, delay: textAt + 0.4 }}
                className="flex flex-wrap gap-[0.75rem]"
              >
                {primaryButton && (
                  <a href={primaryButton.href} className="btn-primary group">
                    <NickhoRollLabel text={primaryButton.text} />
                  </a>
                )}
                {secondaryButton && (
                  <a href={secondaryButton.href} className="btn-secondary group">
                    <NickhoRollLabel text={secondaryButton.text} />
                  </a>
                )}
              </motion.div>
            )}
            {trainingBanner && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: "1rem" }}
                animate={{ opacity: 1, y: "0rem" }}
                transition={{ duration: 0.7, ease: expoOut, delay: textAt + 0.5 }}
                className="w-full"
              >
                <a
                  href={trainingBanner.href}
                  onClick={handleTrainingClick}
                  aria-label={`${trainingBanner.text} — ${trainingBanner.ctaText}`}
                  className="glass-panel group relative flex w-full items-center justify-between gap-3 overflow-hidden rounded-[var(--radius-card)] border-accent/45 px-4 py-3 text-foreground shadow-[inset_0_1px_1px_rgba(255,255,255,0.48),inset_0_-1px_2px_rgba(57,255,20,0.4),0_26px_64px_-18px_rgba(0,0,0,0.95),0_0_38px_-12px_rgba(57,255,20,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/80 hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.6),inset_0_-1px_2px_rgba(57,255,20,0.52),0_26px_64px_-14px_rgba(0,0,0,0.96),0_0_44px_-8px_rgba(57,255,20,0.58)] sm:px-5 sm:py-3.5"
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
                      className="size-2.5 shrink-0 rounded-full bg-accent shadow-[0_0_12px_rgba(57,255,20,0.8)] animate-pulse"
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
          </div>

          {shown.length > 0 && (
            <ul className="glass-panel grid shrink-0 grid-cols-3 gap-[clamp(1rem,2.5vw,2.5rem)] px-[clamp(1.25rem,2.4vw,2.25rem)] py-[clamp(1rem,2vw,1.5rem)] lg:text-right">
              {shown.map((stat, i) => (
                <li key={`${i}-${stat.label}`} className="flex min-w-0 flex-col lg:items-end">
                  <NickhoOdometer
                    value={stat.value}
                    delay={textAt + i * 0.12}
                    duration={1.2}
                    ease={power3Out}
                    stagger={0.07}
                    className="neon-text-glow font-[family-name:var(--font-heading)] text-[clamp(2rem,1.2rem+2.6vw,4rem)] uppercase text-white"
                  />
                  <div className="overflow-hidden">
                    <motion.p {...rise(textAt + 0.15 + i * 0.12)} className="text-[length:var(--text-small)] leading-[1.4] text-white/85">
                      {stat.label}
                    </motion.p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {highlight && (left || highlight.value) && (
            <div className="flex shrink-0 flex-col lg:items-end lg:text-right">
              <div className="overflow-hidden">
                <motion.p {...rise(textAt + 0.4)} className="text-[length:var(--text-small)] leading-[1.4] text-white/80">
                  {highlight.label}
                </motion.p>
              </div>
              {left ? (
                <NickhoOdometer value={left} delay={0} duration={1} ease={power3Out} stagger={0.02} className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase" />
              ) : (
                <div className="overflow-hidden">
                  <motion.p {...rise(textAt + 0.45)} className="whitespace-nowrap font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase leading-[1.1]">
                    {highlight.value}
                  </motion.p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {loading && play && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[63] overflow-hidden">
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.01, delay: REVEAL }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-[clamp(1.5rem,5vh,3rem)] bg-background text-foreground"
          >
            <div className="flex gap-[clamp(0.75rem,2vw,1.25rem)]">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="relative size-[clamp(1.75rem,4vw,3rem)] overflow-hidden rounded-[calc(var(--radius)/2)] border border-white/15 bg-white/[0.04] backdrop-blur-md">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: [0, 1, 1, 0], scale: [0.4, 1, 1, 1] }}
                    transition={{
                      duration: LIGHTS_OUT + 0.05 - (0.05 + i * LIGHT_STEP),
                      times: [0, 0.12 / (LIGHTS_OUT - i * LIGHT_STEP), 0.99, 1],
                      ease: expoOut,
                      delay: 0.05 + i * LIGHT_STEP,
                    }}
                    className="absolute inset-0 bg-accent shadow-[0_0_24px_rgba(57,255,20,0.75)]"
                  />
                </div>
              ))}
            </div>
            <motion.p
              initial={{ y: "0%" }}
              animate={{ y: "-30%" }}
              transition={{ duration: 0.6, ease: expoInOut, delay: WIPE }}
              className="font-[family-name:var(--font-heading)] text-[length:var(--text-display)] uppercase leading-[0.9] tabular-nums"
            >
              {countText}
            </motion.p>
          </motion.div>
          <motion.div
            initial={{ y: "101%" }}
            animate={{ y: ["101%", "0%", "0%", "-101%"] }}
            transition={{ duration: WIPE_DUR, times: [0, 0.42, 0.5, 1], ease: [expoInOut, "linear", expoInOut], delay: WIPE }}
            className="absolute inset-0 bg-accent"
          />
        </div>
      )}
    </section>
  );
};

export default HeroStatsTakeover;
