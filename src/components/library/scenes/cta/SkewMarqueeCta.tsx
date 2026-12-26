"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useFullBleed } from "@/components/kit/useFullBleed";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type SkewMarqueeCtaProps = {
  text?: string;
  secondaryText?: string;
  speed?: number;
  secondSpeed?: number;
  scrollBoost?: number;
  className?: string;
  firstBand?: BandColors;
  secondBand?: BandColors;
};

type BandColors = { background?: string; text?: string };

const wrap = (v: number) => ((v % 50) + 50) % 50;

const Band = ({
  text,
  direction,
  run,
  velocity,
  skew,
  speed,
  angle,
  tone,
  colors,
}: {
  text: string;
  direction: 1 | -1;
  run: boolean;
  velocity: MotionValue<number>;
  skew: MotionValue<number>;
  speed: number;
  angle: number;
  tone: "primary" | "glass";
  colors?: BandColors;
}) => {
  const base = useMotionValue(direction === 1 ? 0 : 25);
  const flip = useRef(1);
  const x = useTransform(base, (v) => `${-wrap(v)}%`);
  const skewX = useTransform(skew, (s) => s * direction);

  useAnimationFrame((_, delta) => {
    if (!run) return;
    const v = velocity.get();
    if (Math.abs(v) > 20) flip.current = v > 0 ? 1 : -1;
    const boost = 1 + Math.min(Math.abs(v) / 500, 4);
    base.set(base.get() + direction * flip.current * speed * boost * (Math.min(delta, 50) / 1000));
  });

  return (
    <div
      aria-hidden="true"
      style={{ transform: `rotate(${angle}deg)`, background: colors?.background, color: colors?.text }}
      className={cn(
        "relative w-[130%] -translate-x-[11.5%] py-[clamp(10px,1.4vw,20px)]",
        tone === "primary"
          ? "border-y border-white/55 bg-accent text-accent-foreground shadow-[0_0_40px_rgba(57,255,20,0.45)]"
          : "border-y border-accent/45 bg-card/85 text-foreground backdrop-blur-xl shadow-[0_18px_48px_rgba(0,0,0,0.85),0_0_32px_rgba(57,255,20,0.2)]",
      )}
    >
      <motion.div style={{ x, skewX: run ? skewX : 0 }} className="flex w-max will-change-transform">
        {Array.from({ length: 2 }, (_, half) => (
          <div key={half} className="flex shrink-0">
            {Array.from({ length: Math.max(4, Math.ceil(40 / Math.max(1, text.length))) }, (_, i) => (
              <div
                key={`${half}-${i}`}
                className="flex shrink-0 items-center gap-[0.55em] whitespace-nowrap pr-[0.55em] font-[family-name:var(--font-heading)] text-[clamp(2rem,5.5vw,5rem)] uppercase leading-[1.05] tracking-[0.02em]"
              >
                {text}
                <div className={cn("size-[0.22em] shrink-0 rotate-45", tone === "primary" ? "bg-black" : "bg-accent shadow-[0_0_12px_rgba(57,255,20,0.9)]")} />
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const SkewMarqueeCta = ({
  text = "Toluca · América · Voit",
  secondaryText,
  speed = 2.6,
  secondSpeed = 0.9,
  scrollBoost = 1.2,
  className,
  firstBand,
  secondBand,
}: SkewMarqueeCtaProps) => {
  const reduce = useReducedMotion() ?? false;
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [pageVisible, setPageVisible] = useState(true);
  const { scrollY } = useScroll();
  const smoothed = useSpring(useVelocity(scrollY), { damping: 40, stiffness: 260 });
  const velocity = useTransform(smoothed, (v) => v * scrollBoost);
  const skew = useTransform(velocity, [-2500, 2500], [12, -12], { clamp: true });
  const run = inView && pageVisible && !reduce;

  useEffect(() => {
    const update = () => setPageVisible(document.visibilityState === "visible");
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  return (
    <div ref={bleedRef} className="relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] w-[calc(100vw-var(--sbw,0px))] max-w-none">
      <div ref={ref} className={cn("relative w-full overflow-x-clip py-[clamp(44px,8svh,96px)]", className)}>
        <p className="sr-only">{secondaryText ? `${text} — ${secondaryText}` : text}</p>
        <div className="relative z-10 w-full">
          <Band text={text} direction={1} run={run} velocity={velocity} skew={skew} speed={speed} angle={-3} tone="primary" colors={firstBand} />
        </div>
        <div className="relative -mt-[clamp(18px,3vw,42px)] w-full">
          <Band
            text={secondaryText ?? text}
            direction={-1}
            run={run}
            velocity={velocity}
            skew={skew}
            speed={speed * secondSpeed}
            angle={3}
            tone="glass"
            colors={secondBand}
          />
        </div>
      </div>
    </div>
  );
};

export default SkewMarqueeCta;
