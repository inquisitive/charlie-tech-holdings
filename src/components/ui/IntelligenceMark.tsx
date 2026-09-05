/**
 * IntelligenceMark — an original, abstract SVG motif: concentric orbital rings,
 * a faceted core, and a small constellation of nodes joined by hairlines. A
 * visual metaphor for an "architecture of intelligence" — self-authored, no
 * licensed imagery. Rotation is disabled when motion is off.
 */
export function IntelligenceMark({
  motionOff,
  className = "",
}: {
  motionOff: boolean;
  className?: string;
}) {
  const nodes = [
    { x: 100, y: 18, r: 4, red: true },
    { x: 176, y: 74, r: 3 },
    { x: 158, y: 168, r: 3.4 },
    { x: 60, y: 176, r: 3 },
    { x: 26, y: 86, r: 3.4 },
    { x: 132, y: 120, r: 2.6 },
    { x: 74, y: 96, r: 2.6 },
  ];
  return (
    <div
      className={`relative grid place-items-center ${className}`}
      role="img"
      aria-label="An abstract mark of concentric orbits and connected nodes representing Charlie Tech Holdings' architecture of intelligence."
    >
      <svg viewBox="0 0 200 200" width="100%" height="100%" style={{ maxHeight: "70vh" }} aria-hidden>
        <defs>
          <radialGradient id="im-core" cx="42%" cy="38%" r="70%">
            <stop offset="0%" stopColor="#EDEAE0" />
            <stop offset="55%" stopColor="#C9CDD0" />
            <stop offset="100%" stopColor="#60737A" />
          </radialGradient>
          <linearGradient id="im-red" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EE5A50" />
            <stop offset="100%" stopColor="#D8212A" />
          </linearGradient>
        </defs>

        {/* concentric orbits */}
        <g
          fill="none"
          stroke="#C9CDD0"
          strokeOpacity="0.28"
          style={{
            transformOrigin: "100px 100px",
            animation: motionOff ? undefined : "im-spin 60s linear infinite",
          }}
        >
          <circle cx="100" cy="100" r="92" />
          <circle cx="100" cy="100" r="70" strokeOpacity="0.2" />
          <ellipse cx="100" cy="100" rx="92" ry="40" strokeOpacity="0.16" />
          <ellipse cx="100" cy="100" rx="40" ry="92" strokeOpacity="0.16" />
        </g>

        {/* connecting hairlines */}
        <g stroke="#C9CDD0" strokeOpacity="0.35" strokeWidth="0.75">
          {nodes.map((n, i) => (
            <line key={i} x1="100" y1="100" x2={n.x} y2={n.y} />
          ))}
        </g>

        {/* nodes */}
        <g
          style={{
            transformOrigin: "100px 100px",
            animation: motionOff ? undefined : "im-spin-rev 90s linear infinite",
          }}
        >
          {nodes.map((n, i) => (
            <circle
              key={i}
              cx={n.x}
              cy={n.y}
              r={n.r}
              fill={n.red ? "url(#im-red)" : "#E5E2D7"}
              opacity={n.red ? 1 : 0.85}
            />
          ))}
        </g>

        {/* faceted core */}
        <g style={{ transformOrigin: "100px 100px", animation: motionOff ? undefined : "im-breathe 7s ease-in-out infinite" }}>
          <rect x="80" y="80" width="40" height="40" rx="4" transform="rotate(45 100 100)" fill="url(#im-core)" />
          <rect x="88" y="88" width="24" height="24" rx="2" transform="rotate(45 100 100)" fill="#090B10" opacity="0.35" />
        </g>
      </svg>

      <style>{`
        @keyframes im-spin { to { transform: rotate(360deg); } }
        @keyframes im-spin-rev { to { transform: rotate(-360deg); } }
        @keyframes im-breathe { 0%,100% { transform: scale(1); } 50% { transform: scale(1.06); } }
      `}</style>
    </div>
  );
}
