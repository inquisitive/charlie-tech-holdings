/**
 * A vertical section label that runs up the left edge — an archival index
 * marker. Hidden from very small screens where the horizontal room is scarce.
 */
export function SectionLabel({ children }: { children: string }) {
  return (
    <span
      className="pointer-events-none absolute left-4 top-1/2 hidden -translate-y-1/2 select-none font-grotesk text-[11px] uppercase tracking-eyebrow text-ivory/40 md:inline-block lg:left-6"
      style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
      aria-hidden
    >
      {children}
    </span>
  );
}
