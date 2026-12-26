import { useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Cta = { text: string; href: string };

type CtaCheckerFlagProps = {
  title: string;
  primaryCta: Cta;
  secondaryCta?: Cta;
  ariaLabel?: string;
  className?: string;
};

const ROWS = 3;
const COLUMNS = 26;
const MOBILE_COLUMNS = 12;
const MAX_ACTIVE = 16;
const FLICKER_EASE = "cubic-bezier(0.4, 0, 0.2, 1)";

const between = (min: number, max: number) => min + Math.random() * (max - min);

const CtaCheckerFlag = ({ title, primaryCta, secondaryCta, ariaLabel, className }: CtaCheckerFlagProps) => {
  const bandRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const bandInView = useInView(bandRef);

  useEffect(() => {
    const band = bandRef.current;
    if (!band || reduce || !bandInView) return;
    const cells = Array.from(band.querySelectorAll<HTMLElement>("[data-square]")).filter((cell) => cell.offsetParent !== null);
    const active = new Set<HTMLElement>();
    let timer = 0;
    const tick = () => {
      if (active.size < MAX_ACTIVE) {
        const free = cells.filter((cell) => !active.has(cell));
        const cell = free[Math.floor(Math.random() * free.length)];
        if (cell) {
          active.add(cell);
          const low = Math.random() < 0.22 ? between(0.25, 0.4) : between(0.45, 0.65);
          const down = between(0.6, 1.4);
          const hold = between(0, 0.3);
          const up = between(0.6, 1.4);
          const total = down + hold + up;
          const flicker = cell.animate(
            [
              { opacity: 1, easing: FLICKER_EASE },
              { opacity: low, offset: down / total },
              { opacity: low, offset: (down + hold) / total, easing: FLICKER_EASE },
              { opacity: 1 },
            ],
            { duration: total * 1000 },
          );
          flicker.onfinish = () => active.delete(cell);
        }
      }
      timer = window.setTimeout(tick, between(80, 140));
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [bandInView, reduce]);

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative overflow-hidden pb-[var(--section-space)] text-white", className)}>
      <div ref={bandRef} aria-hidden="true" className="flex flex-col [mask-image:linear-gradient(to_bottom,black_30%,transparent)]">
        {Array.from({ length: ROWS }, (_, row) => (
          <div key={row} className="flex">
            {Array.from({ length: COLUMNS }, (_, column) => (
              <div key={column} className={cn("aspect-square flex-1", column >= MOBILE_COLUMNS && "hidden lg:block")}>
                {(row + column) % 2 === 0 && <div data-square className="size-full border border-white/[0.04] bg-accent/[0.09] shadow-[inset_0_0_12px_rgba(57,255,20,0.12)]" />}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="mx-auto w-[var(--container)] pt-[clamp(2.5rem,5vw,4.5rem)]">
        <div className="glass-panel mx-auto flex max-w-[54rem] flex-col items-center px-[clamp(1.5rem,4vw,3.75rem)] py-[clamp(3rem,6vw,5rem)] text-center">
          <MaskedLineReveal tag="h2" text={title} from="110%" duration={0.6} stagger={0.04} ease={[0.16, 1, 0.3, 1]} className="max-w-[13em] text-balance text-[length:var(--text-h1)] leading-[1.1] text-white [overflow-wrap:anywhere]" />
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.8, ease: kit.ease, delay: 0.12 }}
            className="mt-[clamp(1.75rem,3vw,2.25rem)] flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-center"
          >
            <a
              href={primaryCta.href}
              {...(primaryCta.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              className="btn-primary group"
            >
              <NickhoRollLabel text={primaryCta.text} />
            </a>
            {secondaryCta && (
              <a
                href={secondaryCta.href}
                {...(secondaryCta.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                className="btn-secondary group"
              >
                <NickhoRollLabel text={secondaryCta.text} />
              </a>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CtaCheckerFlag;
