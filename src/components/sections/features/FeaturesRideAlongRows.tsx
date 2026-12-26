import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { usePreloadImages } from "@/components/kit/kitMotion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import FilmPreviewLayers, { useFilmPreview } from "@/components/animation/FilmPreview";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Row = { title: string; description?: string; meta?: string; href?: string; imageSrc?: string; imageAlt?: string };

type FeaturesRideAlongRowsProps = {
  title: string;
  items: Row[];
  viewText?: string;
  ariaLabel?: string;
  className?: string;
};

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const FeaturesRideAlongRows = ({ title, items, viewText = "View", ariaLabel, className }: FeaturesRideAlongRowsProps) => {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);
  const { listProps, enterRow, layers } = useFilmPreview<HTMLDivElement>();
  const hasImages = items.some((item) => item.imageSrc);

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} data-scene="" className={cn("relative overflow-clip bg-transparent py-[var(--section-space)] text-white", className)}>
      <div className="mx-auto w-[var(--container)]">
        <MaskedLineReveal tag="h2" text={title} duration={0.6} stagger={0.04} ease={EXPO} className="mx-auto max-w-[16em] text-balance text-center text-[length:var(--text-h1)] leading-[1.1] text-white [overflow-wrap:anywhere]" />
        <div {...listProps} className="relative mt-[clamp(3rem,7vw,7.5rem)]">
          <ul className="flex flex-col gap-[0.875rem]">
            {items.map((item, index) => {
              const body = (
                <div className="flex flex-col gap-[0.5rem] px-[clamp(1.25rem,2.8vw,2.25rem)] py-[clamp(1.25rem,2.4vw,1.85rem)] lg:flex-row lg:items-end lg:justify-between lg:gap-[var(--gap)]">
                  <div className="flex min-w-0 flex-col gap-[0.375rem]">
                    <h3 className="text-[length:var(--text-h3)] leading-[1.05] text-white transition-colors duration-200 group-hover:text-accent [overflow-wrap:anywhere]">{item.title}</h3>
                    {item.description && <p className="text-[length:var(--text-small)] leading-[1.45] text-white/80">{item.description}</p>}
                  </div>
                  {item.meta && <p className="shrink-0 whitespace-nowrap rounded-full border border-accent/35 bg-accent/10 px-3 py-1 text-[length:var(--text-small)] leading-[1.2] text-accent tabular-nums backdrop-blur-md">{item.meta}</p>}
                </div>
              );
              return (
                <motion.li
                  key={index}
                  initial={reduce ? false : { opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.8, ease: EXPO, delay: Math.min(index, 3) * 0.06 }}
                  onMouseEnter={() => enterRow(index)}
                  className="glass-card group text-white"
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      {...(item.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="block"
                    >
                      {body}
                    </a>
                  ) : (
                    body
                  )}
                </motion.li>
              );
            })}
          </ul>
          {hasImages && (
            <div className="hidden [@media(hover:hover)_and_(pointer:fine)]:contents">
              <FilmPreviewLayers
                layers={layers}
                count={items.length}
                viewText={viewText}
                frameClassName="w-[clamp(10rem,22vw,20rem)] rounded-[var(--radius-image)] border border-white/30 shadow-[0_24px_60px_rgba(0,0,0,0.9),0_0_32px_rgba(57,255,20,0.38)]"
                circleClassName="shadow-[0_0_24px_rgba(57,255,20,0.85)]"
                labelClassName="font-[family-name:var(--font-heading)] uppercase"
                renderSlide={(index) => (
                  <div key={index} className="relative aspect-square w-full bg-card">
                    {items[index].imageSrc && <Media src={items[index].imageSrc} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />}
                  </div>
                )}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturesRideAlongRows;
