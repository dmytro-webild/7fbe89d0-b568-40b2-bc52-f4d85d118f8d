"use client";

import type { MouseEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface DirectionalListItem {
  stage: string;
  club: string;
  period: string;
  href?: string;
}

export interface DirectionalListHoverProps {
  title?: string;
  items: DirectionalListItem[];
  headers?: [string, string, string];
  type?: "x" | "y" | "all";
  hideHeaders?: boolean;
  ariaLabel?: string;
  className?: string;
  rowClassName?: string;
}

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const directionMap: Record<string, string> = {
  top: "translateY(-100%)",
  bottom: "translateY(100%)",
  left: "translateX(-100%)",
  right: "translateX(100%)",
};

const getDirection = (e: MouseEvent<HTMLElement>, type: "x" | "y" | "all") => {
  const { left, top, width: w, height: h } = e.currentTarget.getBoundingClientRect();
  const x = e.clientX - left;
  const y = e.clientY - top;
  if (type === "y") return y < h / 2 ? "top" : "bottom";
  if (type === "x") return x < w / 2 ? "left" : "right";
  const d: [string, number][] = [
    ["top", y],
    ["right", w - x],
    ["bottom", h - y],
    ["left", x],
  ];
  return d.reduce((a, b) => (a[1] < b[1] ? a : b))[0];
};

const DirectionalListHover = ({
  title,
  items,
  headers = ["Etapa", "Club / Proyecto", "Periodo"],
  type = "y",
  hideHeaders = false,
  ariaLabel,
  className,
  rowClassName,
}: DirectionalListHoverProps) => {
  const reduce = useReducedMotion();

  const enter = (e: MouseEvent<HTMLElement>) => {
    const tile = e.currentTarget.firstElementChild as HTMLElement | null;
    if (!tile) return;
    const dir = getDirection(e, type);
    tile.style.transition = "none";
    tile.style.transform = directionMap[dir] ?? "translate(0, 0)";
    tile.getBoundingClientRect();
    tile.style.transition = "";
    tile.style.transform = "translate(0%, 0%)";
  };

  const leave = (e: MouseEvent<HTMLElement>) => {
    const tile = e.currentTarget.firstElementChild as HTMLElement | null;
    if (!tile) return;
    tile.style.transform = directionMap[getDirection(e, type)] ?? "translate(0, 0)";
  };

  return (
    <section aria-label={ariaLabel ?? title ?? "Trayectoria"} className={cn("relative bg-transparent py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        {title && (
          <MaskedLineReveal
            tag="h2"
            text={title}
            duration={0.6}
            stagger={0.04}
            ease={EXPO}
            className="mb-[clamp(2rem,4vw,3.5rem)] text-center text-[length:var(--text-h1)] leading-[1.08] text-white [overflow-wrap:anywhere]"
          />
        )}

        <div className="glass-panel overflow-hidden">
          <div className={cn("hidden grid-cols-[1.2fr_1.4fr_15rem] items-center gap-[1rem] border-b border-white/15 px-[clamp(1.25rem,3vw,2.5rem)] py-4 md:grid", hideHeaders && "hidden")}>
            <p className="m-0 text-[length:var(--text-small)] font-bold uppercase tracking-[0.12em] text-accent">{headers[0]}</p>
            <p className="m-0 text-[length:var(--text-small)] font-bold uppercase tracking-[0.12em] text-accent">{headers[1]}</p>
            <p className="m-0 text-right text-[length:var(--text-small)] font-bold uppercase tracking-[0.12em] text-accent">{headers[2]}</p>
          </div>
          <ul className="flex flex-col">
            {items.map((item, i) => {
              const content = (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-accent shadow-[inset_0_0_24px_rgba(255,255,255,0.45)] will-change-transform [transform:translateY(-100%)] [transition:transform_0.45s_cubic-bezier(0.16,1,0.3,1)] motion-reduce:[transition:none]"
                  />
                  <div className="relative z-[1] grid w-full grid-cols-1 items-center gap-2 md:grid-cols-[1.2fr_1.4fr_15rem] md:gap-[1rem]">
                    <p className="m-0 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase leading-[1.1] text-white transition-colors duration-300 group-hover:text-black">
                      {item.stage}
                    </p>
                    <p className="m-0 text-[length:var(--text-body)] font-medium text-muted-foreground transition-colors duration-300 group-hover:text-black/90">
                      {item.club}
                    </p>
                    <p className="m-0 inline-flex w-fit max-w-full items-center rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[length:var(--text-small)] font-bold uppercase leading-snug tracking-[0.06em] text-accent tabular-nums transition-colors duration-300 group-hover:border-black/40 group-hover:bg-black/15 group-hover:text-black md:ml-auto md:min-w-[7rem] md:justify-center md:text-center">
                      {item.period}
                    </p>
                  </div>
                </>
              );

              return (
                <motion.li
                  key={`${item.stage}-${item.period}`}
                  initial={reduce ? false : { opacity: 0, x: i % 2 === 0 ? -36 : 36 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                  transition={{ duration: 0.65, ease: EXPO, delay: Math.min(i, 4) * 0.05 }}
                  className="border-t border-white/10 first:border-t-0"
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      {...(item.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                      onMouseEnter={enter}
                      onMouseLeave={leave}
                      className={cn(
                        "group relative flex items-center overflow-hidden px-[clamp(1.25rem,3vw,2.5rem)] py-[clamp(1.15rem,2.4vw,1.75rem)] text-inherit no-underline",
                        rowClassName,
                      )}
                    >
                      {content}
                    </a>
                  ) : (
                    <div
                      onMouseEnter={enter}
                      onMouseLeave={leave}
                      className={cn(
                        "group relative flex items-center overflow-hidden px-[clamp(1.25rem,3vw,2.5rem)] py-[clamp(1.15rem,2.4vw,1.75rem)]",
                        rowClassName,
                      )}
                    >
                      {content}
                    </div>
                  )}
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default DirectionalListHover;
