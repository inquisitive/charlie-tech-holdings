import { useEffect } from "react";
import { useMotion } from "@/lib/motion-context";

/**
 * "A Collected Orbit" opening moment. A faint orbital line slowly draws around
 * a small red point inside a tiny aperture of light on a near-black field.
 * No spinner. For reduced motion it resolves immediately so nothing is blocked.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const { motionOff } = useMotion();

  useEffect(() => {
    const ms = motionOff ? 200 : 1800;
    const t = window.setTimeout(onDone, ms);
    return () => window.clearTimeout(t);
  }, [motionOff, onDone]);

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-space">
      {/* tiny aperture of light */}
      <div
        className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(229,226,215,0.10) 0%, transparent 62%)",
        }}
      />

      <svg
        width="180"
        height="180"
        viewBox="0 0 180 180"
        aria-hidden
        className="relative"
      >
        {/* orbit path */}
        <circle
          cx="90"
          cy="90"
          r="64"
          fill="none"
          stroke="rgba(201,205,208,0.35)"
          strokeWidth="1"
          strokeLinecap="round"
          style={
            motionOff
              ? undefined
              : {
                  strokeDasharray: 402,
                  strokeDashoffset: 402,
                  animation: "orbit-draw 1500ms cubic-bezier(0.22,1,0.36,1) forwards",
                }
          }
        />
        {/* the red point riding the orbit */}
        <g
          style={
            motionOff
              ? undefined
              : {
                  transformOrigin: "90px 90px",
                  animation: "orbit-spin 1800ms linear",
                }
          }
        >
          <circle cx="90" cy="26" r="3.5" fill="#D8212A" />
          <circle cx="90" cy="26" r="8" fill="#D8212A" opacity="0.25" />
        </g>
      </svg>

      <p className="absolute bottom-16 font-grotesk text-[11px] uppercase tracking-eyebrow text-ivory/45">
        A Collected Orbit
      </p>

      {/* Local keyframes so the preloader is fully self-contained */}
      <style>{`
        @keyframes orbit-draw {
          to { stroke-dashoffset: 0; }
        }
        @keyframes orbit-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(320deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes orbit-draw { to { stroke-dashoffset: 402; } }
          @keyframes orbit-spin { to { transform: none; } }
        }
      `}</style>
    </div>
  );
}
