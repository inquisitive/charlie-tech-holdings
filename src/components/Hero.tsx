import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useContent } from "@/lib/lang-context";
import { useMotion } from "@/lib/motion-context";
import { usePointerParallax } from "@/hooks/usePointerParallax";
import { IntelligenceMark } from "./ui/IntelligenceMark";
import { SectionLabel } from "./ui/SectionLabel";

gsap.registerPlugin(ScrollTrigger);

/** Hero — headline, sub, two CTAs, and an abstract "architecture of
 *  intelligence" mark, across five parallax depth layers. Scroll settles the
 *  mark; desktop pointer adds a capped (~12px) drift to foreground layers.
 *  Inert under reduced motion. */
export function Hero() {
  const { motionOff } = useMotion();
  const { hero } = useContent();
  const rootRef = useRef<HTMLElement | null>(null);
  const parallaxRef = usePointerParallax<HTMLDivElement>();

  useLayoutEffect(() => {
    if (motionOff || !rootRef.current) return;
    const ctx = gsap.context((self) => {
      const q = self.selector!;
      const mark = q(".hero-mark")[0] as HTMLElement;
      const typeInner = q(".hero-type-inner")[0] as HTMLElement;
      const mid = q(".hero-mid")[0] as HTMLElement;
      const far = q(".hero-far")[0] as HTMLElement;

      gsap.fromTo(mark, { scale: 0.9, yPercent: 6 },
        { scale: 1.04, yPercent: -4, ease: "none",
          scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "center center", scrub: true } });
      gsap.fromTo(typeInner, { yPercent: 12 }, { yPercent: -12, ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(mid, { yPercent: 6 }, { yPercent: -6, ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(far, { yPercent: 3 }, { yPercent: -3, ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: true } });
    }, rootRef);
    return () => ctx.revert();
  }, [motionOff]);

  return (
    <section
      ref={rootRef}
      aria-labelledby="hero-heading"
      className="relative grid min-h-[100svh] place-items-center overflow-hidden px-6 py-24"
    >
      <SectionLabel>{hero.sectionLabel}</SectionLabel>

      {/* Layer 1 — far background */}
      <div className="hero-far absolute inset-0" aria-hidden>
        <div className="orbital-field absolute inset-0 opacity-40" />
        <div className="grain absolute inset-0" />
      </div>

      {/* Layer 2 — distant midground flashes */}
      <div className="hero-mid absolute inset-0 overflow-hidden" aria-hidden>
        <FlashField motionOff={motionOff} />
      </div>

      {/* Layers 3–5 */}
      <div ref={parallaxRef} className="relative z-10 grid w-full max-w-6xl place-items-center">
        {/* Layer 3 — the mark */}
        <div className="hero-mark relative h-[min(76vh,560px)] w-[min(84vw,560px)]">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 opacity-70 blur-2xl"
            style={{ background: "radial-gradient(circle at 50% 50%, rgba(96,115,122,0.28) 0%, transparent 68%)" }}
          />
          <IntelligenceMark motionOff={motionOff} className="h-full w-full" />
          <div
            aria-hidden
            className="orbit-hairline pointer-events-none absolute -inset-10 sm:-inset-16"
            style={{ transform: "translate3d(calc(var(--px) * 12px), calc(var(--py) * 12px), 0)" }}
          />
        </div>

        {/* Layer 5 — typography + CTAs */}
        <div
          className="absolute inset-0 z-20 grid place-items-center"
          style={{ transform: "translate3d(calc(var(--px) * 6px), calc(var(--py) * 6px), 0)" }}
        >
          <div className="hero-type-inner mx-auto max-w-4xl px-2 text-center">
            <h1
              id="hero-heading"
              className="display-tight text-balance text-[clamp(2rem,6.2vw,4.6rem)] font-normal text-ivory"
            >
              {hero.headline}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty font-grotesk text-sm leading-relaxed text-ivory/70 sm:text-base">
              {hero.sub}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#ecosystem"
                className="inline-flex items-center rounded-full bg-rocket px-6 py-3 font-grotesk text-[13px] uppercase tracking-wide2 text-ivory transition-transform duration-200 ease-archive hover:-translate-y-0.5"
              >
                {hero.ctaPrimary}
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-ivory/25 px-6 py-3 font-grotesk text-[13px] uppercase tracking-wide2 text-ivory/85 transition-colors duration-200 ease-archive hover:border-ivory/50 hover:text-ivory"
              >
                {hero.ctaSecondary}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* metadata pill */}
      <div className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2">
        <span className="inline-flex items-center rounded-full border border-ivory/15 bg-space/60 px-4 py-2 font-grotesk text-[11px] tracking-wide2 text-ivory/70 backdrop-blur-sm">
          {hero.metadataPill}
        </span>
      </div>
    </section>
  );
}

function FlashField({ motionOff }: { motionOff: boolean }) {
  const cells = [
    { top: "18%", left: "12%", w: 34, h: 12, red: true, delay: 0 },
    { top: "30%", left: "82%", w: 12, h: 12, red: false, delay: 1.4 },
    { top: "68%", left: "8%", w: 12, h: 12, red: false, delay: 2.1 },
    { top: "74%", left: "76%", w: 40, h: 12, red: true, delay: 0.8 },
    { top: "48%", left: "90%", w: 12, h: 12, red: true, delay: 2.6 },
    { top: "12%", left: "60%", w: 12, h: 12, red: false, delay: 3.2 },
  ];
  return (
    <>
      {cells.map((c, i) => (
        <span
          key={i}
          className={c.red ? "bg-rocket" : "bg-ivory"}
          style={{
            position: "absolute", top: c.top, left: c.left, width: c.w, height: c.h, opacity: 0.12,
            animation: motionOff ? undefined : `flash 6s ease-in-out ${c.delay}s infinite`,
          }}
        />
      ))}
      <style>{`@keyframes flash { 0%,100% { opacity: 0.06; } 50% { opacity: 0.20; } }`}</style>
    </>
  );
}
