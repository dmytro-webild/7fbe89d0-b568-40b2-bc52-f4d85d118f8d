"use client";

import { useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";

export type ExpandingCard = {
  tag: string;
  title: string;
  facts?: string[];
  description?: string;
};

type ExpandingQuoteCardsProps = {
  heading?: string;
  items: ExpandingCard[];
  initialIndex?: number;
  className?: string;
  ariaLabel?: string;
};

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const ExpandingQuoteCards = ({
  heading,
  items,
  initialIndex = 0,
  className = "",
  ariaLabel = "Ficha técnica",
}: ExpandingQuoteCardsProps) => {
  const [active, setActive] = useState(initialIndex);
  const reduce = useReducedMotion();
  const transition = reduce ? { duration: 0 } : { type: "spring" as const, duration: 0.45, bounce: 0.08 };
  const n = items.length;

  if (n === 0) return null;

  return (
    <section aria-label={ariaLabel} className={`w-full bg-transparent py-[var(--section-space)] ${className}`}>
      <div className="mx-auto w-[var(--container)]">
        {heading && (
          <MaskedLineReveal
            tag="h2"
            text={heading}
            duration={0.6}
            stagger={0.04}
            ease={EXPO}
            className="mb-[clamp(2rem,4vw,3.5rem)] text-center text-[length:var(--text-h1)] leading-[1.08] text-white [overflow-wrap:anywhere]"
          />
        )}
        <div
          style={
            {
              "--open-w": `calc((100cqw - ${n - 1} * 0.75rem - ${n} * 3.5rem) * ${60 / (60 + 20 * (n - 1))})`,
              "--closed-w": `calc((100cqw - ${n - 1} * 0.75rem - ${n} * 3.5rem) * ${20 / (60 + 20 * (n - 1))})`,
            } as CSSProperties
          }
          className="@container mx-auto flex w-full flex-col gap-4 lg:h-[430px] lg:flex-row lg:gap-3"
        >
          {items.map((item, i) => {
            const open = i === active;
            return (
              <motion.div
                key={`${item.tag}-${item.title}`}
                role="button"
                tabIndex={0}
                aria-expanded={open}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(i);
                  }
                }}
                initial={reduce ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                animate={{ flexGrow: open ? 60 : 20 }}
                transition={transition}
                className={`glass-panel relative flex min-w-0 basis-auto cursor-pointer flex-col overflow-hidden p-6 text-white lg:basis-0 lg:p-7 ${
                  open ? "border-accent/60 shadow-[inset_0_1px_1px_rgba(255,255,255,0.48),inset_0_-1px_2px_rgba(57,255,20,0.4),0_26px_64px_-18px_rgba(0,0,0,0.95),0_0_38px_-12px_rgba(57,255,20,0.45)]" : "hover:border-accent/40"
                }`}
              >
                <p className={`text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase tracking-[0.1em] lg:w-[var(--closed-w)] ${open ? "neon-text-glow text-accent" : "text-white/70"}`}>
                  {item.tag}
                </p>
                <motion.div
                  initial={false}
                  animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
                  transition={transition}
                  className="overflow-hidden lg:mt-10"
                >
                  <div className="pt-6 lg:w-[var(--open-w)] lg:pt-0">
                    <h3 className="text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.1] text-white">
                      {item.title}
                    </h3>
                    {item.facts && item.facts.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {item.facts.map((fact) => (
                          <li
                            key={fact}
                            className="rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 text-[length:var(--text-small)] font-semibold text-white backdrop-blur-md"
                          >
                            {fact}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
                <div className="flex-1" />
                <motion.div
                  initial={false}
                  animate={{ opacity: open ? 0 : 1, rotate: open ? 45 : 0 }}
                  transition={transition}
                  aria-hidden="true"
                  className="absolute right-5 top-5 flex size-9 items-center justify-center rounded-full border border-accent/40 bg-accent/15 text-accent lg:bottom-20 lg:left-7 lg:right-auto lg:top-auto"
                >
                  <Plus className="size-4" />
                </motion.div>
                {item.description && (
                  <p className="mt-6 text-balance text-[length:var(--text-small)] font-medium text-muted-foreground lg:mt-0 lg:w-[var(--closed-w)]">
                    {item.description}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExpandingQuoteCards;
