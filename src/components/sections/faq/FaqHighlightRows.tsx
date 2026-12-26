import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FaqItem = { title: string; description: string };

type FaqHighlightRowsProps = {
  title: string;
  items: FaqItem[];
  ariaLabel?: string;
  className?: string;
};

const FaqHighlightRows = ({ title, items, ariaLabel, className }: FaqHighlightRowsProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const id = useId();
  const [open, setOpen] = useState<number[]>([0]);

  const toggle = (index: number) => setOpen((list) => (list.includes(index) ? list.filter((n) => n !== index) : [...list, index]));

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] max-w-[56rem] flex-col items-center gap-[clamp(2.5rem,5vw,4rem)]">
        <MaskedLineReveal
          tag="h2"
          text={title}
          from="110%"
          duration={0.6}
          stagger={0.04}
          ease={[0.16, 1, 0.3, 1]}
          className="max-w-[20ch] text-balance text-center text-[length:var(--text-h1)] leading-[1.1] [overflow-wrap:anywhere]"
        />
        <ul className="flex w-full flex-col gap-[0.875rem]">
          {items.map((item, index) => {
            const active = open.includes(index);
            return (
              <motion.li
                key={index}
                initial={reduce ? false : { opacity: 0, y: kit.distance }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.8, ease: kit.ease, delay: Math.min(index, 5) * 0.06 }}
                className={cn(
                  "glass-card group relative overflow-hidden px-[clamp(1.25rem,2.6vw,2rem)]",
                  active && "border-accent/50 shadow-[inset_0_1px_1px_rgba(255,255,255,0.48),inset_0_-1px_2px_rgba(57,255,20,0.4),0_26px_64px_-18px_rgba(0,0,0,0.95),0_0_38px_-12px_rgba(57,255,20,0.4)]",
                )}
              >
                <h3>
                  <button
                    type="button"
                    id={`${id}-q-${index}`}
                    aria-expanded={active}
                    aria-controls={`${id}-a-${index}`}
                    onClick={() => toggle(index)}
                    className="grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-start gap-x-6 py-[clamp(1.25rem,2.2vw,1.65rem)] text-left"
                  >
                    <div className={cn("min-w-0 text-balance text-[length:var(--text-h3)] leading-[1.15] transition-colors duration-200 [overflow-wrap:anywhere]", active ? "text-accent neon-text-glow" : "text-white group-hover:text-accent")}>{item.title}</div>
                    <div aria-hidden="true" className="relative mt-[0.35em] size-4 shrink-0">
                      <div className={cn("absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 transition-colors duration-[var(--dur-fast)]", active ? "bg-accent shadow-[0_0_10px_rgba(57,255,20,0.8)]" : "bg-white")} />
                      <div
                        className={cn(
                          "absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-white transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)]",
                          active && "scale-y-0",
                        )}
                      />
                    </div>
                  </button>
                </h3>
                <div
                  id={`${id}-a-${index}`}
                  role="region"
                  aria-labelledby={`${id}-q-${index}`}
                  inert={!active}
                  className={cn("grid transition-[grid-template-rows] duration-[var(--dur-base)] ease-[var(--ease-out)]", active ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="max-w-[40em] pb-[clamp(1.35rem,2.3vw,1.8rem)] pr-10 text-pretty text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">{item.description}</p>
                  </div>
                </div>
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-transparent">
                  <div
                    className={cn(
                      "h-full origin-left bg-accent shadow-[0_0_14px_rgba(57,255,20,0.9)] transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)]",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default FaqHighlightRows;
