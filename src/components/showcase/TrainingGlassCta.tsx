"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Phone } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type TrainingGlassCtaProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  phoneDisplay: string;
  whatsappHref: string;
  ctaLabel: string;
  ariaLabel?: string;
  className?: string;
};

const WhatsAppMark = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.25.7-1.45 1.34-2 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.62-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07s.77-2.18 1.04-2.48c.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.6.17.3.77 1.27 1.66 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.18 1.42z" />
  </svg>
);

const TrainingGlassCta = ({
  eyebrow = "Sesiones 1a1",
  title,
  description,
  phoneDisplay,
  whatsappHref,
  ctaLabel,
  ariaLabel,
  className,
}: TrainingGlassCtaProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== "mouse") return;
    const card = cardRef.current;
    const glare = glareRef.current;
    if (!card || !glare) return;

    const rect = card.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    const rotateY = (px - 0.5) * 11;
    const rotateX = (0.5 - py) * 9;

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      card.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      glare.style.opacity = "1";
      glare.style.background = `radial-gradient(circle 28rem at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255,255,255,0.22) 0%, rgba(57,255,20,0.16) 28%, transparent 66%)`;
    });
  };

  const handleLeave = () => {
    const card = cardRef.current;
    const glare = glareRef.current;
    cancelAnimationFrame(rafRef.current);
    if (card) card.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
    if (glare) glare.style.opacity = "0";
  };

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative overflow-hidden py-[var(--section-space)] text-foreground", className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 50%, rgba(57,255,20,0.16) 0%, rgba(16,80,10,0.08) 44%, transparent 74%)",
        }}
      />
      <div aria-hidden="true" className="glass-orb left-[8%] top-[18%] hidden size-[clamp(7rem,12vw,12rem)] opacity-65 lg:block" />
      <div aria-hidden="true" className="glass-orb bottom-[12%] right-[8%] hidden size-[clamp(6rem,10vw,10rem)] opacity-55 [animation-delay:-5s] lg:block" />

      <div className="relative mx-auto w-[var(--container)]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: kit.distance }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: kit.ease }}
          className="relative"
        >
          <div
            ref={cardRef}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
            style={{
              transform: "perspective(1200px) rotateX(0deg) rotateY(0deg)",
              transformStyle: "preserve-3d",
              transition: reduce ? undefined : "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
            className="glass-panel relative isolate overflow-hidden rounded-[var(--radius-card)] px-[clamp(1.75rem,4.5vw,4.5rem)] py-[clamp(2.5rem,5vw,4.75rem)]"
          >
            {/* Dynamic specular highlight layer */}
            <div
              ref={glareRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300"
            />

            {/* Top beveled liquid-glass highlight rim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.68)_35%,rgba(57,255,20,0.8)_55%,rgba(255,255,255,0.45)_75%,transparent_100%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent_0%,rgba(57,255,20,0.55)_50%,transparent_100%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_84%_28%,rgba(57,255,20,0.22)_0%,transparent_44%),linear-gradient(135deg,rgba(255,255,255,0.09)_0%,transparent_42%,rgba(57,255,20,0.08)_100%)]"
            />

            <div className="relative z-10 grid items-center gap-[clamp(2.5rem,5vw,4.5rem)] lg:grid-cols-[1.2fr_0.8fr]">
              <div
                className="flex flex-col items-start gap-[clamp(1.25rem,2.4vw,1.75rem)]"
                style={reduce ? undefined : { transform: "translateZ(36px)" }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-accent/45 bg-accent/12 px-4 py-1.5 text-[length:var(--text-small)] font-medium leading-none text-accent shadow-[inset_0_1px_1px_rgba(255,255,255,0.38),0_0_22px_rgba(57,255,20,0.28)] backdrop-blur-md">
                  <span aria-hidden="true" className="size-2 rounded-full bg-accent shadow-[0_0_12px_rgba(57,255,20,0.95)]" />
                  {eyebrow}
                </span>

                <MaskedLineReveal
                  tag="h2"
                  text={title}
                  from="110%"
                  duration={0.65}
                  stagger={0.05}
                  ease={[0.16, 1, 0.3, 1]}
                  className="neon-text-glow text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] leading-[1.06] text-white [overflow-wrap:anywhere]"
                />

                {description && (
                  <p className="max-w-[34rem] text-pretty text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">
                    {description}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary group gap-2.5 px-6 py-4"
                  >
                    <WhatsAppMark className="size-5 shrink-0" />
                    <NickhoRollLabel text={ctaLabel} />
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary group gap-2 px-5 py-4"
                  >
                    <Phone aria-hidden="true" className="size-4 shrink-0 text-accent" />
                    <span className="font-sans text-[length:var(--text-small)] font-semibold tracking-normal normal-case tabular-nums text-white">
                      {phoneDisplay}
                    </span>
                  </a>
                </div>
              </div>

              {/* Layered 3D glass emblem */}
              <div
                aria-hidden="true"
                className="relative mx-auto flex aspect-square w-full max-w-[17rem] items-center justify-center lg:max-w-[20rem]"
                style={reduce ? undefined : { transformStyle: "preserve-3d", transform: "translateZ(24px)" }}
              >
                {/* Orbiting 3D neon glass ring */}
                <div className="glass-ring-3d inset-[-6%] opacity-75" />

                {/* Back tilted glass plate */}
                <div
                  className="absolute inset-[14%] rounded-[2rem] border border-white/20 bg-[linear-gradient(145deg,rgba(255,255,255,0.14)_0%,rgba(57,255,20,0.08)_50%,rgba(0,0,0,0.5)_100%)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_28px_64px_-16px_rgba(0,0,0,0.95),0_0_48px_-12px_rgba(57,255,20,0.38)] backdrop-blur-xl"
                  style={reduce ? undefined : { transform: "rotate(-10deg) translateZ(16px)" }}
                />

                {/* Front frosted 3D glass prism */}
                <div
                  className="relative flex size-[66%] flex-col items-center justify-center rounded-[2rem] border border-white/35 bg-[linear-gradient(155deg,rgba(255,255,255,0.22)_0%,rgba(57,255,20,0.16)_46%,rgba(0,0,0,0.55)_100%)] shadow-[inset_0_2px_2px_rgba(255,255,255,0.62),inset_0_-2px_6px_rgba(57,255,20,0.42),0_30px_70px_-18px_rgba(0,0,0,0.95),0_0_54px_-8px_rgba(57,255,20,0.48)] backdrop-blur-2xl"
                  style={reduce ? undefined : { transform: "translateZ(52px)" }}
                >
                  <div className="flex size-[4.75rem] items-center justify-center rounded-[1.35rem] border border-white/60 bg-[linear-gradient(160deg,rgba(168,255,145,0.96)_0%,rgba(57,255,20,0.92)_50%,rgba(28,192,0,0.96)_100%)] text-black shadow-[inset_0_2px_3px_rgba(255,255,255,0.82),0_12px_34px_-6px_rgba(57,255,20,0.82)]">
                    <WhatsAppMark className="size-10" />
                  </div>
                  <p className="neon-text-glow mt-4 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-none text-white">
                    1a1
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrainingGlassCta;
