"use client";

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

const DirectionalListHover = ({
  title,
  items,
  headers = ["Etapa", "Club / Proyecto", "Periodo"],
  hideHeaders = false,
  ariaLabel,
  className,
  rowClassName,
}: DirectionalListHoverProps) => {
  const reduce = useReducedMotion();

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
                    className="pointer-events-none absolute inset-[3px] rounded-[var(--radius-image)] border border-transparent bg-transparent transition-[border-color,box-shadow] duration-300 ease-[var(--ease-out)] group-hover:border-accent group-hover:shadow-[0_0_12px_rgba(57,255,20,0.7),inset_0_0_6px_rgba(57,255,20,0.3)] group-focus-visible:border-accent group-focus-visible:shadow-[0_0_12px_rgba(57,255,20,0.7),inset_0_0_6px_rgba(57,255,20,0.3)] group-active:border-accent group-active:shadow-[0_0_12px_rgba(57,255,20,0.7),inset_0_0_6px_rgba(57,255,20,0.3)] motion-reduce:transition-none"
                  />
                  <div className="relative z-[1] grid w-full grid-cols-1 items-center gap-2 md:grid-cols-[1.2fr_1.4fr_15rem] md:gap-[1rem]">
                    <p className="m-0 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase leading-[1.1] text-white">
                      {item.stage}
                    </p>
                    <p className="m-0 text-[length:var(--text-body)] font-medium text-muted-foreground">
                      {item.club}
                    </p>
                    <p className="m-0 inline-flex w-fit max-w-full items-center rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[length:var(--text-small)] font-bold uppercase leading-snug tracking-[0.06em] text-accent tabular-nums md:ml-auto md:min-w-[7rem] md:justify-center md:text-center">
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
                      className={cn(
                        "group relative flex items-center px-[clamp(1.25rem,3vw,2.5rem)] py-[clamp(1.15rem,2.4vw,1.75rem)] text-inherit no-underline focus-visible:outline-none",
                        rowClassName,
                      )}
                    >
                      {content}
                    </a>
                  ) : (
                    <div
                      className={cn(
                        "group relative flex items-center px-[clamp(1.25rem,3vw,2.5rem)] py-[clamp(1.15rem,2.4vw,1.75rem)]",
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
