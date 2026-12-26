"use client";

import type { MouseEvent } from "react";
import { useLenis } from "lenis/react";
import { ArrowRight } from "lucide-react";

type TopTrainingBannerProps = {
  text?: string;
  ctaText?: string;
  href?: string;
};

const TopTrainingBanner = ({
  text = "Entrena conmigo 1 a 1",
  ctaText = "Ir a sesiones",
  href = "#entrena",
}: TopTrainingBannerProps) => {
  const lenis = useLenis();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith("#")) return;
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    event.preventDefault();
    if (lenis) {
      lenis.scrollTo(target, { offset: 0, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.history.replaceState(null, "", href);
  };

  return (
    <div className="relative mx-auto w-[var(--container)] py-2">
      <a
        href={href}
        onClick={handleClick}
        aria-label={`${text} — ${ctaText}`}
        className="glass-panel group relative flex w-full items-center justify-between gap-4 overflow-hidden rounded-[var(--radius-card)] border-accent/40 px-[clamp(1.25rem,3vw,2.25rem)] py-[clamp(1rem,2vw,1.35rem)] text-foreground shadow-[inset_0_1px_1px_rgba(255,255,255,0.42),inset_0_-1px_2px_rgba(57,255,20,0.3),0_18px_46px_-18px_rgba(0,0,0,0.9),0_0_32px_-12px_rgba(57,255,20,0.42)] transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/75 hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.55),inset_0_-1px_2px_rgba(57,255,20,0.45),0_22px_54px_-16px_rgba(0,0,0,0.95),0_0_40px_-8px_rgba(57,255,20,0.58)]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(57,255,20,0.1)_0%,rgba(57,255,20,0.16)_50%,transparent_100%)] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span className="relative flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="size-2.5 shrink-0 rounded-full bg-accent shadow-[0_0_12px_rgba(57,255,20,0.95)] animate-pulse"
          />
          <span className="font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase leading-tight tracking-[0.04em] text-white sm:text-[length:var(--text-body)]">
            {text}
          </span>
        </span>
        <span className="relative inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/45 bg-accent/15 px-3.5 py-2 text-[length:var(--text-small)] font-semibold leading-none text-accent transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-black">
          <span className="hidden sm:inline">{ctaText}</span>
          <ArrowRight
            aria-hidden="true"
            className="size-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
            strokeWidth={2.4}
          />
        </span>
      </a>
    </div>
  );
};

export default TopTrainingBanner;
