import { useMotion } from "@/lib/motion-context";

/**
 * A small, always-reachable control that lets any visitor turn off scrubbed
 * motion and parallax. When the OS already requests reduced motion the toggle
 * still renders (so a visitor can confirm the calm state) but reflects that
 * motion is off. Uses aria-pressed for assistive tech.
 */
export function SkipMotionButton({ className = "" }: { className?: string }) {
  const { userSkipped, systemReduced, motionOff, toggleSkip } = useMotion();

  const label = motionOff ? "Motion off" : "Skip motion";

  return (
    <button
      type="button"
      onClick={toggleSkip}
      aria-pressed={userSkipped}
      disabled={systemReduced}
      title={
        systemReduced
          ? "Your system already requests reduced motion"
          : "Turn scroll-driven motion on or off"
      }
      className={`group inline-flex items-center gap-2 rounded-full border border-ivory/20 bg-space/70 px-4 py-2 font-grotesk text-[11px] uppercase tracking-wide2 text-ivory/80 backdrop-blur-sm transition-colors duration-200 ease-archive hover:border-ivory/40 hover:text-ivory disabled:opacity-50 ${className}`}
    >
      <span
        aria-hidden
        className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
          motionOff ? "bg-teal" : "bg-rocket"
        }`}
      />
      {label}
    </button>
  );
}
