import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotion } from "@/lib/motion-context";

gsap.registerPlugin(ScrollTrigger);

/**
 * Initialises Lenis smooth scrolling and syncs it with GSAP's ScrollTrigger so
 * scrubbed timelines stay in lockstep with the smoothed scroll position.
 *
 * When motion is off (OS reduced-motion OR the visitor pressed "Skip motion"),
 * Lenis is not started at all — the page falls back to the browser's native
 * scroll, which is the accessible default. Touch scrolling is left native
 * (smoothTouch disabled) to avoid the well-known momentum/jank issues on phones.
 */
export function useSmoothScroll(): void {
  const { motionOff } = useMotion();

  useEffect(() => {
    if (motionOff) {
      // Ensure any triggers created elsewhere still measure correctly.
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      // Native touch scrolling — Lenis smoothTouch is intentionally left off.
      touchMultiplier: 1,
      wheelMultiplier: 1,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      // GSAP ticker time is in seconds; Lenis expects milliseconds.
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, [motionOff]);
}
