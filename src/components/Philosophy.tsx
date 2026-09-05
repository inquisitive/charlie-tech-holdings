import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useContent } from "@/lib/lang-context";
import { useMotion } from "@/lib/motion-context";

gsap.registerPlugin(ScrollTrigger);

/** Full-screen typographic interlude. One sentence resolves at a time over a
 *  defocused orbital field. Static + fully readable under reduced motion. */
export function Philosophy() {
  const { motionOff } = useMotion();
  const { philosophy } = useContent();
  const rootRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    if (motionOff || !rootRef.current) return;
    const ctx = gsap.context((self) => {
      const q = self.selector!;
      const l1 = q(".il-line-1")[0] as HTMLElement;
      const l2 = q(".il-line-2")[0] as HTMLElement;
      const attr = q(".il-attr")[0] as HTMLElement;
      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: { trigger: rootRef.current, start: "top top", end: "+=260%", scrub: true, pin: true, anticipatePin: 1 },
      });
      tl.fromTo(l1, { yPercent: 110 }, { yPercent: 0, duration: 0.6 }, 0.05);
      tl.to(l1, { yPercent: -110, duration: 0.6 }, 0.9);
      tl.fromTo(l2, { yPercent: 110 }, { yPercent: 0, duration: 0.7 }, 1.1);
      tl.fromTo(attr, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 1.9);
    }, rootRef);
    return () => ctx.revert();
  }, [motionOff]);

  return (
    <section
      ref={rootRef}
      aria-labelledby="philosophy-heading"
      className="relative grid min-h-[100svh] place-items-center overflow-hidden bg-space px-6"
    >
      <h2 id="philosophy-heading" className="sr-only">{philosophy.lines[0]}</h2>

      <div className="absolute inset-0" aria-hidden>
        <div className="orbital-field absolute inset-0 opacity-30" />
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(circle at 50% 50%, transparent 30%, rgba(9,11,16,0.7) 75%)" }}
        />
      </div>

      {motionOff ? (
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          {philosophy.lines.map((line) => (
            <p key={line} className="mb-6 text-balance font-display text-[clamp(1.6rem,4.5vw,3rem)] font-normal leading-tight text-ivory">
              {line}
            </p>
          ))}
          <p className="mt-8 font-grotesk text-sm uppercase tracking-wide2 text-steel">{philosophy.attribution}</p>
        </div>
      ) : (
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <div className="relative grid min-h-[38vh] place-items-center">
            <div className="overflow-hidden">
              <p className="il-line-1 text-balance font-display text-[clamp(1.7rem,5vw,3.2rem)] font-normal leading-tight text-ivory">
                {philosophy.lines[0]}
              </p>
            </div>
            <div className="absolute overflow-hidden">
              <p className="il-line-2 text-balance font-display text-[clamp(1.5rem,4.2vw,2.7rem)] font-normal leading-tight text-ivory">
                {philosophy.lines[1]}
              </p>
            </div>
          </div>
          <p className="il-attr mt-10 font-grotesk text-sm uppercase tracking-wide2 text-steel">{philosophy.attribution}</p>
        </div>
      )}
    </section>
  );
}
