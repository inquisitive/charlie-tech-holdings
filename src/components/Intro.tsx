import { motion } from "framer-motion";
import { useContent } from "@/lib/lang-context";
import { useMotion } from "@/lib/motion-context";
import { GoldLeaves } from "./ui/GoldLeaves";

/** Opening panel — near-black with an aperture of light and an abstract orbital
 *  map. Restrained brand + headline. Fades in; instant under reduced motion. */
export function Intro() {
  const { motionOff } = useMotion();
  const { intro } = useContent();

  const rise = (delay: number) =>
    motionOff
      ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      aria-labelledby="intro-heading"
      className="relative grid min-h-[100svh] place-items-center overflow-hidden px-6"
    >
      <div className="orbital-field absolute inset-0 opacity-60" aria-hidden />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(229,226,215,0.06) 0%, transparent 60%)" }}
      />
      {/* faint warm glow, high and centred, so the leaves feel lit */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 45% at 50% 32%, rgba(201,162,75,0.10) 0%, transparent 70%)",
        }}
      />
      <div className="grain absolute inset-0" aria-hidden />

      {/* drifting gold leaves */}
      <GoldLeaves motionOff={motionOff} />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.p
          {...rise(0.05)}
          className="mb-8 font-grotesk text-[11px] uppercase tracking-eyebrow text-rocket"
        >
          {intro.eyebrow}
        </motion.p>
        <motion.h1
          {...rise(0.15)}
          id="intro-heading"
          className="display-tight text-[clamp(3rem,11vw,7.5rem)] font-normal text-ivory"
        >
          {intro.headline}
        </motion.h1>
        <motion.p
          {...rise(0.3)}
          className="mx-auto mt-8 max-w-xl text-pretty font-grotesk text-base leading-relaxed text-ivory/70 sm:text-lg"
        >
          {intro.subhead}
        </motion.p>
      </div>

      <motion.div {...rise(0.5)} className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2">
        <div className="flex flex-col items-center gap-3">
          <span className="font-grotesk text-[11px] uppercase tracking-wide2 text-ivory/50">
            {intro.microcopy}
          </span>
          <span
            aria-hidden
            className="h-10 w-px bg-gradient-to-b from-ivory/40 to-transparent"
            style={motionOff ? undefined : { animation: "scroll-hint 2.2s ease-in-out infinite" }}
          />
        </div>
      </motion.div>

      <style>{`
        @keyframes scroll-hint {
          0%,100% { transform: scaleY(0.5); opacity: 0.35; transform-origin: top; }
          50% { transform: scaleY(1); opacity: 0.8; transform-origin: top; }
        }
      `}</style>
    </section>
  );
}
