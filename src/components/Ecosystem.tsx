import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useContent } from "@/lib/lang-context";
import { useMotion } from "@/lib/motion-context";
import { SectionLabel } from "./ui/SectionLabel";

gsap.registerPlugin(ScrollTrigger);

/** The ecosystem — three specialised divisions as staggered cards with shallow
 *  parallax drift and warm physical-paper shadows. */
export function Ecosystem() {
  const { motionOff } = useMotion();
  const { ecosystem } = useContent();
  const rootRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    if (motionOff || !rootRef.current) return;
    const ctx = gsap.context((self) => {
      const cards = self.selector!(".eco-card") as HTMLElement[];
      const rates = [-40, -70, -22];
      cards.forEach((card, i) => {
        gsap.fromTo(card, { y: -rates[i] * 0.5 }, { y: rates[i] * 0.5, ease: "none",
          scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, rootRef);
    return () => ctx.revert();
  }, [motionOff]);

  return (
    <section
      id="ecosystem"
      ref={rootRef}
      aria-labelledby="ecosystem-heading"
      className="relative overflow-hidden px-6 py-28 md:py-40"
    >
      <SectionLabel>{ecosystem.sectionLabel}</SectionLabel>
      <div className="absolute inset-0" aria-hidden>
        <div className="orbital-field absolute inset-0 opacity-20" />
        <div className="grain absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <header className="mb-16 max-w-2xl">
          <h2 id="ecosystem-heading" className="text-[clamp(2rem,5vw,3.4rem)] font-normal leading-tight text-ivory">
            {ecosystem.heading}
          </h2>
          <p className="mt-5 max-w-reading text-pretty font-grotesk text-base leading-relaxed text-ivory/70">
            {ecosystem.intro}
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-3 md:gap-6">
          {ecosystem.divisions.map((d, i) => (
            <article
              key={d.tag}
              className="eco-card paper-card relative rounded-[6px] p-7 shadow-paper"
              style={{
                marginTop: i === 1 ? "3.5rem" : i === 2 ? "1.25rem" : 0,
                transform: `rotate(${i === 0 ? -1.1 : i === 2 ? 1.2 : 0}deg)`,
              }}
            >
              <div className="flex items-baseline justify-between">
                <span className="font-grotesk text-[11px] uppercase tracking-wide2 text-space/50">{d.tag}</span>
                <span className="h-2 w-2 rounded-full bg-rocket" aria-hidden />
              </div>
              <h3 className="mt-8 font-display text-2xl font-medium leading-snug text-space">{d.title}</h3>
              <p className="mt-2 font-grotesk text-[12px] uppercase tracking-wide2 text-rocket/90">{d.focus}</p>
              <p className="mt-4 font-grotesk text-[15px] leading-relaxed text-space/70">{d.capability}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
