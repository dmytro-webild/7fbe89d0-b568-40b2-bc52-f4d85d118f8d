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
      lenis.scrollTo(target, { offset: -40, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.history.replaceState(null, "", href);
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      aria-label={`${text} — ${ctaText}`}
      className="group fixed inset-x-0 top-0 z-[60] flex h-10 items-center justify-center border-b border-accent/35 bg-background/80 px-4 text-foreground backdrop-blur-xl shadow-[inset_0_-1px_0_rgba(57,255,20,0.22),0_10px_28px_-14px_rgba(57,255,20,0.45)] transition-colors duration-300 hover:border-accent/65 hover:bg-background/92"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(57,255,20,0.12)_50%,transparent_100%)] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span className="relative flex min-w-0 items-center gap-2.5 text-[length:var(--text-small)] leading-none">
        <span
          aria-hidden="true"
          className="size-2 shrink-0 rounded-full bg-accent shadow-[0_0_12px_rgba(57,255,20,0.9)] animate-pulse"
        />
        <span className="truncate font-[family-name:var(--font-heading)] text-[0.75rem] uppercase tracking-[0.05em] text-foreground sm:text-[length:var(--text-small)]">
          {text}
        </span>
        <span
          aria-hidden="true"
          className="hidden h-3 w-px bg-foreground/25 sm:inline-block"
        />
        <span className="hidden items-center gap-1 font-medium text-accent sm:inline-flex">
          {ctaText}
        </span>
        <ArrowRight
          aria-hidden="true"
          className="size-3.5 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1"
          strokeWidth={2.4}
        />
      </span>
    </a>
  );
};

export default TopTrainingBanner;
