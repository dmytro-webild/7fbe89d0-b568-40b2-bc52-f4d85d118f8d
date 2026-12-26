"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { useLenis } from "lenis/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import useMenuDialog from "@/components/kit/useMenuDialog";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type MorphingDockMenuLink = {
  label: string;
  href: string;
};

export type MorphingDockMenuProps = {
  pages: MorphingDockMenuLink[];
  socials?: MorphingDockMenuLink[];
  homeHref?: string;
  brandName?: string;
  openLabel?: string;
  closeLabel?: string;
  className?: string;
  ariaLabel?: string;
};

const PANEL_OPEN_STOPS: [number, number][] = [
  [0, 0],
  [0.0105, 0.005],
  [0.021, 0.02],
  [0.047, 0.081],
  [0.157, 0.467],
  [0.189, 0.563],
  [0.221, 0.645],
  [0.253, 0.717],
  [0.285, 0.778],
  [0.32, 0.829],
  [0.358, 0.872],
  [0.401, 0.909],
  [0.449, 0.938],
  [0.503, 0.961],
  [0.565, 0.977],
  [0.636, 0.987],
  [0.723, 0.994],
  [1, 1],
];

const panelOpenEase = (progress: number) => {
  const p = Math.min(Math.max(progress, 0), 1);
  for (let i = 1; i < PANEL_OPEN_STOPS.length; i += 1) {
    const [endP, endV] = PANEL_OPEN_STOPS[i];
    if (p > endP) continue;
    const [startP, startV] = PANEL_OPEN_STOPS[i - 1];
    return startV + ((endV - startV) * (p - startP)) / (endP - startP);
  }
  return 1;
};

const MorphingDockMenu = ({
  pages,
  socials = [],
  homeHref = "#home",
  brandName,
  openLabel = "Menú",
  closeLabel = "Cerrar",
  className = "",
  ariaLabel = "Navegación inferior",
}: MorphingDockMenuProps) => {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();
  const rootRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const ctrlRef = useRef<{ open: () => void; close: () => void; toggle: () => void }>({
    open: () => {},
    close: () => {},
    toggle: () => {},
  });

  useMenuDialog(open, dockRef, () => ctrlRef.current.close(), false);

  useEffect(() => {
    const root = rootRef.current;
    const dock = dockRef.current;
    const panel = panelRef.current;
    const surface = surfaceRef.current;
    const content = contentRef.current;
    const divider = dividerRef.current;
    const track = trackRef.current;
    const logo = logoRef.current;
    const toggle = toggleRef.current;
    if (!root || !dock || !panel || !surface || !content || !divider || !track || !logo || !toggle) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pageLinks = gsap.utils.toArray<HTMLElement>("[data-page-word]", root);
    const socialLinks = gsap.utils.toArray<HTMLElement>("[data-social-word]", root);
    const allLinks = [...pageLinks, ...socialLinks];
    const animated = [dock, surface, content, ...allLinks, divider, track, logo, toggle];
    const dockEase = CustomEase.create("morphing-dock-ease", "0.2,0,0,1");
    const panelCloseEase = CustomEase.create("morphing-dock-close", "0.645,0.045,0.355,1");
    const contentFadeEase = CustomEase.create("morphing-dock-content", "0.25,0.46,0.45,0.94");
    const linkEase = CustomEase.create("morphing-dock-link", "0.19,1,0.22,1");
    const controlInset = 12;
    const controlRise = 12;
    let activeTimeline: gsap.core.Timeline | null = null;
    let resizeFrame = 0;
    let isOpen = false;

    const getGeometry = () => {
      const styles = getComputedStyle(root);
      const read = (property: string) => Number.parseFloat(styles.getPropertyValue(property)) || 0;
      const available = window.innerWidth - read("--dock-gutter");
      return {
        closedWidth: Math.min(read("--closed-width"), available),
        openWidth: Math.min(read("--open-width"), available),
        barHeight: read("--bar-height"),
        panelHeight: panel.getBoundingClientRect().height,
      };
    };

    const setClosedVisuals = () => {
      const g = getGeometry();
      gsap.set(dock, { width: g.closedWidth });
      gsap.set(surface, { height: g.barHeight });
      gsap.set(content, { autoAlpha: 0 });
      gsap.set(allLinks, { yPercent: 105 });
      gsap.set(divider, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(track, { y: 0 });
      gsap.set([logo, toggle], { x: 0, y: 0 });
    };

    const setOpenVisuals = () => {
      const g = getGeometry();
      gsap.set(dock, { width: g.openWidth });
      gsap.set(surface, { height: g.panelHeight });
      gsap.set(content, { autoAlpha: 1 });
      gsap.set(allLinks, { yPercent: 0 });
      gsap.set(divider, { scaleX: 1, transformOrigin: "left center" });
      gsap.set(track, { y: "-1em" });
      gsap.set(logo, { x: controlInset, y: -controlRise });
      gsap.set(toggle, { x: -controlInset, y: -controlRise });
    };

    const createOpeningAnimation = () => {
      const g = getGeometry();
      activeTimeline?.kill();
      const timeline = gsap.timeline({ paused: true, defaults: { overwrite: "auto" } });
      timeline.addLabel("open", 0);
      timeline.addLabel("expand", 0.12);
      timeline.to(dock, { width: g.openWidth, duration: 0.65, ease: dockEase }, "open");
      timeline.to(surface, { height: g.panelHeight, duration: 0.65, ease: panelOpenEase }, "expand");
      timeline.set(content, { autoAlpha: 1 }, "expand");
      timeline.to(track, { y: "-1em", duration: 0.6, ease: linkEase }, "expand");
      timeline.to(
        [logo, toggle],
        {
          x: (index: number) => (index === 0 ? controlInset : -controlInset),
          y: -controlRise,
          duration: 0.65,
          ease: panelOpenEase,
        },
        "expand"
      );
      timeline.to(pageLinks, { yPercent: 0, duration: 1, ease: linkEase, stagger: 0.045 }, "expand+=0.22");
      timeline.to(socialLinks, { yPercent: 0, duration: 0.9, ease: linkEase, stagger: 0.05 }, "expand+=0.3");
      timeline.to(divider, { scaleX: 1, duration: 1.1, ease: panelOpenEase }, "expand+=0.28");
      if (reduce) timeline.timeScale(100);
      activeTimeline = timeline;
      return timeline;
    };

    const createClosingAnimation = () => {
      const g = getGeometry();
      activeTimeline?.kill();
      const timeline = gsap.timeline({ paused: true, defaults: { overwrite: "auto" } });
      timeline.addLabel("close", 0);
      timeline.to(content, { autoAlpha: 0, duration: 0.3, ease: contentFadeEase }, "close");
      timeline.to(dock, { width: g.closedWidth, duration: 0.52, ease: dockEase }, "close");
      timeline.to(surface, { height: g.barHeight, duration: 0.52, ease: panelCloseEase }, "close");
      timeline.to(track, { y: 0, duration: 0.6, ease: linkEase }, "close");
      timeline.to([logo, toggle], { x: 0, y: 0, duration: 0.52, ease: panelCloseEase }, "close");
      timeline.set(allLinks, { yPercent: 105 }, "close+=0.3");
      timeline.set(divider, { scaleX: 0 }, "close+=0.3");
      if (reduce) timeline.timeScale(100);
      activeTimeline = timeline;
      return timeline;
    };

    const openPanel = () => {
      if (isOpen) return;
      isOpen = true;
      setOpen(true);
      createOpeningAnimation().play(0);
    };

    const closePanel = () => {
      if (!isOpen) return;
      isOpen = false;
      setOpen(false);
      createClosingAnimation().play(0);
    };

    const syncVisuals = () => {
      activeTimeline?.kill();
      activeTimeline = null;
      if (isOpen) setOpenVisuals();
      else setClosedVisuals();
    };

    const onResize = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(syncVisuals);
    };

    ctrlRef.current = {
      open: openPanel,
      close: closePanel,
      toggle: () => (isOpen ? closePanel() : openPanel()),
    };
    window.addEventListener("resize", onResize);
    setClosedVisuals();

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(resizeFrame);
      activeTimeline?.kill();
      gsap.killTweensOf(animated);
      gsap.set(animated, { clearProps: "all" });
      ctrlRef.current = { open: () => {}, close: () => {}, toggle: () => {} };
    };
  }, []);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    ctrlRef.current.close();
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
    <div
      ref={rootRef}
      data-open={open}
      className={cn(
        "group/dock pointer-events-none fixed inset-0 z-50 text-foreground",
        "[--bar-height:54px] [--closed-width:274px] [--dock-gutter:24px] [--open-width:480px] [--panel-height:min(548px,calc(100dvh-48px))] [--panel-radius:26px]",
        "min-[880px]:[--closed-width:328px] min-[880px]:[--dock-gutter:32px] min-[880px]:[--open-width:520px] min-[880px]:[--panel-height:min(576px,calc(100dvh-80px))] min-[880px]:[--panel-radius:28px]",
        className
      )}
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label={closeLabel}
        onClick={() => ctrlRef.current.close()}
        className="invisible pointer-events-none fixed inset-0 z-[1] cursor-default bg-black/45 opacity-0 backdrop-blur-[2px] transition-opacity duration-500 group-data-[open=true]/dock:visible group-data-[open=true]/dock:pointer-events-auto group-data-[open=true]/dock:opacity-100"
      />

      <nav
        ref={dockRef}
        aria-label={ariaLabel}
        className="pointer-events-none fixed bottom-4 left-1/2 z-[2] h-[var(--bar-height)] w-[min(var(--closed-width),calc(100vw-var(--dock-gutter)))] -translate-x-1/2 will-change-[width] min-[880px]:bottom-7"
      >
        <div
          ref={panelRef}
          id="morphing-dock-panel"
          aria-hidden={!open}
          inert={!open}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[var(--panel-height)] group-data-[open=true]/dock:pointer-events-auto"
        >
          <div
            ref={surfaceRef}
            className={cn(
              "absolute inset-x-0 bottom-0 h-[var(--bar-height)] overflow-hidden rounded-[var(--panel-radius)] border text-foreground backdrop-blur-2xl will-change-[height]",
              "bg-[linear-gradient(155deg,rgba(14,24,16,0.92)_0%,rgba(5,10,6,0.94)_56%,rgba(0,0,0,0.96)_100%)]",
              "transition-[border-color,box-shadow] duration-500",
              open
                ? "border-accent/45 shadow-[inset_0_1px_1px_rgba(255,255,255,0.48),inset_0_-1px_2px_rgba(57,255,20,0.4),0_26px_64px_-18px_rgba(0,0,0,0.95),0_0_38px_-12px_rgba(57,255,20,0.4)]"
                : "border-white/22 shadow-[inset_0_1px_1px_rgba(255,255,255,0.42),inset_0_-1px_2px_rgba(57,255,20,0.28),0_20px_50px_-14px_rgba(0,0,0,0.95),0_0_28px_-12px_rgba(57,255,20,0.34)]"
            )}
          >
            {/* Ambient specular & neon glow inside the glass panel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 18% 12%, rgba(57,255,20,0.2) 0%, transparent 48%), radial-gradient(circle at 86% 88%, rgba(57,255,20,0.14) 0%, transparent 52%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.65)_32%,rgba(57,255,20,0.8)_55%,rgba(255,255,255,0.45)_78%,transparent_100%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent_0%,rgba(57,255,20,0.5)_50%,transparent_100%)]"
            />

            <div
              ref={contentRef}
              data-lenis-prevent
              className="pointer-events-none invisible absolute inset-0 flex flex-col justify-between overflow-y-auto px-6 pb-[calc(var(--bar-height)+2rem)] pt-8 opacity-0 group-data-[open=true]/dock:pointer-events-auto min-[880px]:px-9 min-[880px]:pb-[calc(var(--bar-height)+2.25rem)] min-[880px]:pt-10"
            >
              <ul className="m-0 flex list-none flex-col gap-0.5 p-0 font-[family-name:var(--font-heading)] text-[clamp(1.25rem,3.1dvh,1.9rem)] uppercase leading-[1.2] tracking-[0.01em] [&:has(a:focus-visible)_a:not(:focus-visible)_span]:opacity-[0.32] [&:has(a:hover)_a:not(:hover)_span]:opacity-[0.32]">
                {pages.map((page) => (
                  <li key={`${page.href}-${page.label}`} className="overflow-hidden">
                    <a
                      data-page-word
                      href={page.href}
                      onClick={(event) => handleLinkClick(event, page.href)}
                      {...(page.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="group/w pointer-events-auto relative inline-block py-0.5 align-top leading-[inherit] text-white transition-colors duration-300 before:absolute before:left-0 before:top-1/2 before:h-[2px] before:w-[0.45em] before:origin-left before:-translate-y-1/2 before:scale-x-0 before:rounded-full before:bg-accent before:shadow-[0_0_10px_rgba(57,255,20,0.85)] before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.19,1,0.22,1)] before:content-[''] hover:text-accent hover:before:scale-x-100 focus-visible:text-accent focus-visible:before:scale-x-100"
                    >
                      <span className="block transition-[transform,opacity,filter] duration-[500ms,300ms,300ms] ease-[cubic-bezier(0.19,1,0.22,1),cubic-bezier(0.25,0.46,0.45,0.94),ease] group-hover/w:translate-x-[0.65em] group-hover/w:drop-shadow-[0_0_18px_rgba(57,255,20,0.55)] group-focus-visible/w:translate-x-[0.65em]">
                        {page.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              {socials.length > 0 && (
                <div className="pt-4">
                  <div
                    ref={dividerRef}
                    aria-hidden="true"
                    className="mb-4 block h-px w-full origin-left bg-[linear-gradient(90deg,rgba(57,255,20,0.65)_0%,rgba(255,255,255,0.22)_60%,transparent_100%)]"
                  />
                  <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-[length:var(--text-small)] font-medium leading-[1.4] [&:has(a:focus-visible)_a:not(:focus-visible)_span]:opacity-[0.35] [&:has(a:hover)_a:not(:hover)_span]:opacity-[0.35]">
                    {socials.map((social) => (
                      <li key={`${social.href}-${social.label}`} className="overflow-hidden">
                        <a
                          data-social-word
                          href={social.href}
                          onClick={(event) => handleLinkClick(event, social.href)}
                          {...(social.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                          className="group/w pointer-events-auto relative inline-block align-top leading-[inherit] text-muted-foreground transition-colors duration-300 before:absolute before:left-0 before:top-1/2 before:h-[2px] before:w-[0.45em] before:origin-left before:-translate-y-1/2 before:scale-x-0 before:rounded-full before:bg-accent before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.19,1,0.22,1)] before:content-[''] hover:text-accent hover:before:scale-x-100 focus-visible:text-accent focus-visible:before:scale-x-100"
                        >
                          <span className="block transition-[transform,opacity] duration-[500ms,300ms] ease-[cubic-bezier(0.19,1,0.22,1),cubic-bezier(0.25,0.46,0.45,0.94)] group-hover/w:translate-x-[0.7em] group-focus-visible/w:translate-x-[0.7em]">
                            {social.label}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="pointer-events-auto absolute inset-x-0 bottom-0 z-[2] flex h-[var(--bar-height)] items-center justify-between overflow-visible rounded-full py-1 pl-4 pr-1 text-foreground">
          {brandName ? (
            <a
              ref={logoRef}
              href={homeHref}
              onClick={(event) => handleLinkClick(event, homeHref)}
              className="flex min-w-0 items-center gap-2.5 text-white no-underline transition-colors duration-300 will-change-transform hover:text-accent"
            >
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-full bg-accent shadow-[0_0_12px_rgba(57,255,20,0.9)]"
              />
              <span className="m-0 truncate font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase leading-none tracking-[0.05em]">
                {brandName}
              </span>
            </a>
          ) : (
            <a
              ref={logoRef}
              href={homeHref}
              onClick={(event) => handleLinkClick(event, homeHref)}
              aria-label="Inicio"
              className="block h-[1.375rem] w-[1.625rem] text-accent will-change-transform min-[880px]:h-[1.4375rem] min-[880px]:w-7"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="block size-full"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M7 15.5 15.5 7M9.5 18.5 18.5 9.5" />
              </svg>
            </a>
          )}

          <button
            ref={toggleRef}
            type="button"
            aria-label={open ? closeLabel : openLabel}
            aria-expanded={open}
            aria-controls="morphing-dock-panel"
            onClick={() => ctrlRef.current.toggle()}
            className={cn(
              "grid h-full shrink-0 cursor-pointer place-items-center rounded-full border px-5 font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase tracking-[0.04em] transition-[background,border-color,color,box-shadow] duration-300 ease-out will-change-transform",
              open
                ? "border-white/35 bg-black/75 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_0_22px_-4px_rgba(57,255,20,0.45)] hover:border-accent/65 hover:text-accent"
                : "border-white/60 bg-[linear-gradient(160deg,rgba(168,255,145,0.96)_0%,rgba(57,255,20,0.92)_48%,rgba(30,198,0,0.96)_100%)] text-black shadow-[inset_0_2px_2px_rgba(255,255,255,0.75),inset_0_-2px_6px_rgba(0,80,0,0.35),0_8px_24px_-6px_rgba(57,255,20,0.7)] hover:shadow-[inset_0_2px_3px_rgba(255,255,255,0.88),0_10px_28px_-4px_rgba(57,255,20,0.9)]"
            )}
          >
            <div aria-hidden="true" className="block h-[1em] overflow-hidden leading-none">
              <div ref={trackRef} className="flex flex-col will-change-transform">
                <span className="block h-[1em] flex-none basis-[1em]">{openLabel}</span>
                <span className="block h-[1em] flex-none basis-[1em]">{closeLabel}</span>
              </div>
            </div>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default MorphingDockMenu;
