import { useEffect, useRef } from "react";
import { useMotion } from "@/lib/motion-context";
import { useIsTouch } from "./useIsTouch";

/**
 * Tracks the pointer and writes a normalised offset (-1..1 on each axis) to CSS
 * custom properties `--px` and `--py` on the given container. Consumers scale
 * these by a small pixel cap so foreground layers drift gently.
 *
 * Disabled entirely on touch devices and when motion is off. The write is
 * throttled to animation frames and eased toward the target so it never feels
 * twitchy or distracting.
 */
export function usePointerParallax<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const { motionOff } = useMotion();
  const isTouch = useIsTouch();

  useEffect(() => {
    const el = ref.current;
    if (!el || motionOff || isTouch) return;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      targetX = Math.max(-1, Math.min(1, (e.clientX - cx) / (r.width / 2)));
      targetY = Math.max(-1, Math.min(1, (e.clientY - cy) / (r.height / 2)));
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      el.style.setProperty("--px", currentX.toFixed(4));
      el.style.setProperty("--py", currentY.toFixed(4));
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
    };
  }, [motionOff, isTouch]);

  return ref;
}
