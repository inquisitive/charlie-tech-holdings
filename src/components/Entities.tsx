import { useContent } from "@/lib/lang-context";
import { SectionLabel } from "./ui/SectionLabel";

/** The ecosystem in detail — one editorial row per entity. */
export function Entities() {
  const { entities } = useContent();
  return (
    <section
      aria-labelledby="entities-heading"
      className="relative overflow-hidden border-t border-ivory/10 px-6 py-28 md:py-36"
    >
      <SectionLabel>{entities.sectionLabel}</SectionLabel>
      <div className="relative z-10 mx-auto max-w-5xl">
        <header className="mb-16 max-w-2xl">
          <h2 id="entities-heading" className="text-[clamp(2rem,5vw,3.2rem)] font-normal leading-tight text-ivory">
            {entities.heading}
          </h2>
          <p className="mt-5 max-w-reading text-pretty font-grotesk text-base leading-relaxed text-ivory/70">
            {entities.intro}
          </p>
        </header>

        <dl className="divide-y divide-ivory/10">
          {entities.items.map((e, i) => (
            <div key={e.name} className="grid gap-4 py-10 md:grid-cols-[0.9fr_1.4fr] md:gap-10">
              <dt>
                <span className="font-grotesk text-[11px] uppercase tracking-wide2 text-ivory/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-2xl font-medium text-ivory">{e.name}</h3>
                {e.domain && (
                  <p className="mt-2">
                    <a
                      href={`https://${e.domain}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-grotesk text-[13px] tracking-wide2 text-rocket underline-offset-4 hover:underline"
                    >
                      {e.domain}
                    </a>
                  </p>
                )}
              </dt>
              <dd className="max-w-reading font-grotesk text-[15px] leading-relaxed text-ivory/70">{e.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
