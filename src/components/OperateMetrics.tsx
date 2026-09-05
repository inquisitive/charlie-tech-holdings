import { useContent } from "@/lib/lang-context";
import { SectionLabel } from "./ui/SectionLabel";

/** Two-part editorial block: "How we operate" (principles) beside
 *  "Enterprise impact" (outcomes). Calm, static — no scrubbing needed. */
export function OperateMetrics() {
  const { operate } = useContent();
  return (
    <section
      aria-labelledby="operate-heading"
      className="relative overflow-hidden border-t border-ivory/10 px-6 py-28 md:py-36"
    >
      <SectionLabel>{operate.sectionLabel}</SectionLabel>
      <div className="relative z-10 mx-auto grid max-w-6xl gap-16 md:grid-cols-2 md:gap-12">
        {/* How we operate */}
        <div>
          <h2 id="operate-heading" className="text-[clamp(1.7rem,3.6vw,2.6rem)] font-normal leading-tight text-ivory">
            {operate.heading}
          </h2>
          <ul className="mt-10 space-y-8">
            {operate.points.map((p) => (
              <li key={p.title} className="border-l border-ivory/15 pl-5">
                <h3 className="font-display text-lg font-medium text-ivory">{p.title}</h3>
                <p className="mt-2 max-w-reading font-grotesk text-[15px] leading-relaxed text-ivory/65">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Enterprise impact */}
        <div>
          <h2 className="text-[clamp(1.7rem,3.6vw,2.6rem)] font-normal leading-tight text-ivory">
            {operate.metricsHeading}
          </h2>
          <div className="mt-10 space-y-6">
            {operate.metrics.map((m) => (
              <div key={m.title} className="rounded-[6px] border border-ivory/12 bg-ivory/[0.03] p-6">
                <h3 className="font-grotesk text-[12px] uppercase tracking-wide2 text-rocket">{m.title}</h3>
                <p className="mt-3 font-grotesk text-[15px] leading-relaxed text-ivory/75">{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
