import { useEffect, useRef, type ReactNode } from "react";
import { LangProvider, useContent, useLang } from "@/lib/lang-context";

/* ----------------------------------------------------------------------------
 * Charlie Tech Holdings — corporate site.
 * Corporate Identity Edition 03: white is a material, square not soft,
 * one orange element per view, quiet structure, no theatre.
 * Motion is structural — things rise, rules draw, imagery drifts slightly.
 * ------------------------------------------------------------------------- */

/** Scroll-reveal: adds .in when the element enters the viewport. */
function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

/** Gentle vertical drift on scroll for imagery. Respects reduced motion. */
function useParallax(strength = 0.06) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const img = el.querySelector("img");
    if (!img) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const mid = r.top + r.height / 2 - window.innerHeight / 2;
        (img as HTMLElement).style.transform = `translateY(${(-mid * strength).toFixed(1)}px) scale(1.12)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [strength]);
  return ref;
}

/** Interactive gradient field — brand glows that drift and lean toward the pointer. */
function GradientField() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;
    const blobs = [...el.querySelectorAll<HTMLElement>(".blob-wrap")];
    const factors = [0.1, -0.07, 0.05];
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, running = true;
    const onMove = (e: MouseEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
    };
    const tick = () => {
      if (!running) return;
      cx += (tx - cx) * 0.04;
      cy += (ty - cy) * 0.04;
      blobs.forEach((b, i) => {
        const f = factors[i] ?? 0.03;
        b.style.transform = `translate(${cx * f * window.innerWidth}px, ${cy * f * window.innerHeight}px)`;
      });
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      running = false;
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div ref={ref} className="gradient-field" aria-hidden="true">
      <div className="blob-wrap absolute inset-0"><div className="blob blob-orange" /></div>
      <div className="blob-wrap absolute inset-0"><div className="blob blob-brass" /></div>
      <div className="blob-wrap absolute inset-0"><div className="blob blob-graphite" /></div>
    </div>
  );
}

/** Animated tagline: words rise in sequence; the closing sentence carries the sweep. */
function Tagline({ text }: { text: string }) {
  const zh = /[\u4e00-\u9fff]/.test(text);
  const parts = zh ? text.split(/(?<=。)/) : text.split(/(?<=\.)\s+/);
  let n = 0;
  return (
    <>
      {parts.map((sentence, si) => {
        const tokens = zh ? [...sentence] : sentence.split(" ");
        const last = si === parts.length - 1 && parts.length > 1;
        return (
          <span key={si} className="block">
            {tokens.map((t, ti) => {
              const d = 0.25 + n++ * (zh ? 0.07 : 0.11);
              return (
                <span
                  key={ti}
                  className={`tag-word ${last ? "tag-sweep" : ""}`}
                  style={{ "--wd": `${d}s` } as React.CSSProperties}
                >
                  {t}
                  {!zh && ti < tokens.length - 1 ? "\u00A0" : ""}
                </span>
              );
            })}
          </span>
        );
      })}
    </>
  );
}

/** The lockup: Inter Tight 700 wordmark over DM Mono descriptor (section 03). */
function Wordmark({ onNight = false }: { onNight?: boolean }) {
  const { brand } = useContent();
  return (
    <span className="inline-flex flex-col leading-none">
      <span
        className={`font-display font-bold tracking-word text-[20px] ${
          onNight ? "text-white" : "text-graphite"
        }`}
      >
        {brand.word}
      </span>
      <span
        className={`font-mono text-[8px] uppercase tracking-descriptor mt-[3px] ${
          onNight ? "text-white/70" : "text-graphite/70"
        }`}
      >
        {brand.descriptor}
      </span>
    </span>
  );
}

function Nav() {
  const c = useContent();
  const { lang, toggle } = useLang();
  const links = [
    { href: "/#what", label: c.nav.what },
    { href: "/#standard", label: c.nav.standard },
    { href: "/#projects", label: c.nav.projects },
    { href: "/#work", label: c.nav.work },
    { href: "/team", label: c.nav.team },
    { href: "/#contact", label: c.nav.contact },
  ];
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b hairline bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-page items-center justify-between px-6 md:px-10">
        <a href="/" aria-label="Charlie Tech Holdings — home">
          <Wordmark />
        </a>
        <nav className="flex items-center gap-6 md:gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="label hidden text-graphite/70 transition-colors hover:text-graphite sm:inline"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={toggle}
            className="label border hairline px-3 py-2 text-graphite transition-colors hover:border-graphite"
            aria-label={lang === "en" ? "切换到中文" : "Switch to English"}
          >
            {c.toggleLabel}
          </button>
        </nav>
      </div>
    </header>
  );
}

/** DM Mono section label with a hairline that draws in. */
function SectionLabel({ text, id }: { text: string; id?: string }) {
  return (
    <Reveal>
      <div id={id} className="flex items-center gap-4 scroll-mt-24">
        <span className="label text-orangetext">{text}</span>
        <span className="drawline h-px flex-1 bg-rule" aria-hidden />
      </div>
    </Reveal>
  );
}

function Hero() {
  const c = useContent();
  const imgRef = useParallax(0.05);
  return (
    <section className="relative">
      <div className="mx-auto grid max-w-page gap-12 px-6 pb-20 pt-32 md:grid-cols-12 md:px-10 md:pb-24 md:pt-40">
        <div className="md:col-span-7">
          <div className="rise" style={{ "--d": "0.05s" } as React.CSSProperties}>
            <div className="flex items-center gap-4">
              <span className="label text-orangetext">{c.hero.label}</span>
              <span className="h-px w-28 bg-rule" aria-hidden />
            </div>
          </div>
          <h1
            className="mt-10 max-w-[17ch] font-display text-[clamp(2.4rem,5.8vw,5rem)] font-bold leading-[1.08] tracking-display"
          >
            <Tagline text={c.hero.headline} />
          </h1>
          <p
            className="rise mt-10 max-w-reading text-[17px] leading-[1.55] text-graphite/85"
            style={{ "--d": "0.34s" } as React.CSSProperties}
          >
            {c.hero.sub}
          </p>
          <p
            className="rise label mt-12 leading-[2] text-graphite/55"
            style={{ "--d": "0.5s" } as React.CSSProperties}
          >
            {c.hero.meta}
          </p>
        </div>

        <div
          className="rise md:col-span-5"
          style={{ "--d": "0.3s" } as React.CSSProperties}
        >
          <div ref={imgRef} className="photo aspect-[3/4] w-full md:aspect-auto md:h-full md:min-h-[520px]">
            <img
              src="/img/nature/leaf.jpg"
              alt="Fern leaf in close-up, black and white"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Brandtech-style interstitial: one statement, huge, with one orange turn. */
function Statement({ index }: { index: number }) {
  const c = useContent();
  const s = c.statements[index];
  if (!s) return null;
  return (
    <section className="border-y hairline bg-white/30 backdrop-blur-[2px]">
      <div className="mx-auto max-w-page px-6 py-24 md:px-10 md:py-32">
        <Reveal>
          <p className="max-w-[24ch] font-display text-[clamp(1.9rem,4.6vw,3.8rem)] font-bold leading-[1.1] tracking-display">
            {s.plain}
            <span className="text-orange">{s.orange}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** Slow structural marquee — the group's vocabulary in one line. */
function Marquee() {
  const c = useContent();
  const row = (key: string) => (
    <div key={key} className="marquee-row flex shrink-0 items-center" aria-hidden={key === "b"}>
      {c.marquee.map((w, i) => (
        <span key={`${key}-${i}`} className="flex items-center">
          <span className="label whitespace-nowrap px-8 py-4 text-graphite/55">{w}</span>
          <span className="h-1 w-1 bg-orange" aria-hidden />
        </span>
      ))}
    </div>
  );
  return (
    <div className="overflow-hidden border-y hairline bg-white/40 backdrop-blur-[2px]">
      <div className="marquee-track">{[row("a"), row("b")]}</div>
    </div>
  );
}

function What() {
  const c = useContent();
  return (
    <section className="mx-auto max-w-page px-6 py-24 md:px-10">
      <SectionLabel text={c.what.label} id="what" />
      <Reveal>
        <h2 className="mt-8 max-w-[22ch] font-display text-[clamp(1.9rem,4vw,3.2rem)] font-bold leading-[1.08] tracking-display">
          {c.what.heading}
        </h2>
        <p className="mt-5 max-w-reading text-[16px] leading-[1.55] text-graphite/80">
          {c.what.intro}
        </p>
      </Reveal>

      <Reveal>
        <div className="mt-14 grid border-t hairline md:grid-cols-2">
          {c.what.columns.map((col, i) => (
            <div
              key={col.title}
              className={`group border-b hairline py-10 transition-colors hover:bg-wash md:pr-12 ${
                i === 1 ? "md:border-l md:pl-12" : ""
              } ${i === 0 ? "md:pl-0" : ""} px-0 md:px-0`}
            >
              <h3 className="font-display text-[22px] font-bold tracking-display">{col.title}</h3>
              <p className="mt-4 max-w-reading text-[15px] leading-[1.6] text-graphite/80">
                {col.body}
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-16 bg-wash/80 p-8 md:p-12">
          <span className="label text-orangetext">{c.what.modelsLabel}</span>
          <h3 className="mt-5 font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold tracking-display">
            {c.what.modelsHeading}
          </h3>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            {c.what.models.map((m) => (
              <div key={m.title} className="border-t border-graphite/20 pt-5">
                <h4 className="font-display text-[18px] font-bold tracking-display">{m.title}</h4>
                <p className="mt-3 text-[15px] leading-[1.6] text-graphite/80">{m.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[13px] leading-[1.6] text-graphite/60">{c.what.modelsNote}</p>
        </div>
      </Reveal>
    </section>
  );
}

/** The one dark moment on the page: the Partnership Standard panel. */
function Standard() {
  const c = useContent();
  return (
    <section className="mx-auto max-w-page px-6 py-24 md:px-10">
      <SectionLabel text={c.standard.label} id="standard" />
      <div className="mt-14 grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <h2 className="max-w-[16ch] font-display text-[clamp(1.9rem,4vw,3.2rem)] font-bold leading-[1.08] tracking-display">
            {c.standard.heading}
          </h2>
          <div className="mt-10 space-y-0 border-t hairline">
            {c.standard.practice.map((p) => (
              <div key={p.title} className="border-b hairline py-6">
                <h4 className="font-display text-[16px] font-bold tracking-display">{p.title}</h4>
                <p className="mt-2 text-[14px] leading-[1.55] text-graphite/75">{p.body}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="md:col-span-7">
          <div className="bg-night p-8 text-white md:p-12">
            <span className="label text-orange">{c.standard.panelLabel}</span>
            <h3 className="mt-6 font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold tracking-display">
              {c.standard.panelHeading}
            </h3>
            <p className="mt-4 text-[15px] text-white/80">{c.standard.panelSub}</p>
            <div className="mt-8 grid grid-cols-2 gap-8">
              {c.standard.thresholds.map((t) => (
                <div key={t.caption}>
                  <div className="font-display text-[clamp(2rem,4.4vw,3.2rem)] font-bold tracking-display">
                    {t.value}
                  </div>
                  <div className="label mt-2 text-white/60">{t.caption}</div>
                </div>
              ))}
            </div>
            <p className="mt-10 border-t border-white/20 pt-5 text-[12.5px] leading-[1.6] text-white/60">
              {c.standard.footnote}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Projects() {
  const c = useContent();
  return (
    <section className="mx-auto max-w-page px-6 py-24 md:px-10">
      <SectionLabel text={c.projects.label} id="projects" />
      <Reveal>
        <h2 className="mt-8 max-w-[20ch] font-display text-[clamp(1.9rem,4vw,3.2rem)] font-bold leading-[1.08] tracking-display">
          {c.projects.heading}
        </h2>
        <p className="mt-5 max-w-reading text-[16px] leading-[1.55] text-graphite/80">
          {c.projects.intro}
        </p>
      </Reveal>

      <div className="mt-14 border-t hairline">
        {c.projects.items.map((p) => {
          const inner = (
            <div className="grid gap-4 py-10 transition-transform duration-500 ease-out group-hover:translate-x-2 md:grid-cols-12 md:items-center">
              <span className="font-mono text-[13px] text-graphite/45 transition-colors group-hover:text-orangetext md:col-span-1">
                {p.no}
              </span>
              {p.img && (
                <div className="photo aspect-[4/3] w-40 max-w-full md:col-span-2 md:w-full">
                  <img src={p.img} alt={p.imgAlt ?? ""} loading="lazy" />
                </div>
              )}
              <div className={p.img ? "md:col-span-3" : "md:col-span-4"}>
                <h3 className="font-display text-[clamp(1.5rem,2.8vw,2.2rem)] font-bold tracking-display">
                  {p.name}
                </h3>
                <span className="label mt-2 block text-graphite/55">{p.tag}</span>
              </div>
              <p className="text-[15px] leading-[1.6] text-graphite/80 md:col-span-4">{p.body}</p>
              <div className="md:col-span-2 md:text-right">
                {p.href ? (
                  <span className="label inline-block border-b border-orangetext pb-1 text-orangetext">
                    {c.projects.visit}{" "}
                    <span className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      ↗
                    </span>
                  </span>
                ) : (
                  <span className="label text-graphite/45">{p.status}</span>
                )}
              </div>
            </div>
          );
          return p.href ? (
            <Reveal key={p.no}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.name} — ${p.linkLabel}`}
                className="group block border-b hairline transition-colors hover:bg-wash"
              >
                {inner}
              </a>
            </Reveal>
          ) : (
            <Reveal key={p.no}>
              <div className="group border-b hairline">{inner}</div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/** Selected work — typographic marks, equal optical weight (co-branding rule). */
function Work() {
  const c = useContent();
  const bandRef = useParallax(0.07);
  return (
    <section className="pb-24">
      <div className="mx-auto max-w-page px-6 md:px-10">
        <SectionLabel text={c.work.label} id="work" />
        <Reveal>
          <h2 className="mt-8 max-w-[20ch] font-display text-[clamp(1.9rem,4vw,3.2rem)] font-bold leading-[1.08] tracking-display">
            {c.work.heading}
          </h2>
          <p className="mt-5 max-w-reading text-[16px] leading-[1.55] text-graphite/80">
            {c.work.intro}
          </p>
        </Reveal>

        <Reveal>
          <div className="mt-14 grid border-t hairline sm:grid-cols-2 lg:grid-cols-4">
            {c.work.clients.map((cl, i) => (
              <div
                key={cl.name}
                className={`group flex min-h-[180px] flex-col justify-between border-b hairline px-0 py-8 pr-8 transition-colors hover:bg-wash ${
                  i > 0 ? "sm:border-l sm:pl-8" : ""
                }`}
              >
                <div className="flex h-12 items-center">
                  {cl.logo ? (
                    <img
                      src={cl.logo}
                      alt={cl.name}
                      className="h-7 w-auto max-w-full opacity-60 grayscale transition-opacity duration-300 group-hover:opacity-90 md:h-8"
                    />
                  ) : (
                    <span className="font-display text-[clamp(1.3rem,2vw,1.7rem)] font-bold tracking-display text-graphite/55 transition-colors duration-300 group-hover:text-graphite">
                      {cl.name}
                    </span>
                  )}
                </div>
                <span className="label mt-6 text-graphite/45">{cl.sector}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Full-bleed image break — the brand's architecture, drifting slightly. */}
      <Reveal className="mt-20">
        <div ref={bandRef} className="photo h-[280px] w-full md:h-[420px]">
          <img
            src="/img/nature/ocean-wave.jpg"
            alt="Powerful ocean wave crashing, in black and white"
            loading="lazy"
          />
        </div>
      </Reveal>
    </section>
  );
}

function Contact() {
  const c = useContent();
  return (
    <section className="mx-auto max-w-page px-6 py-24 md:px-10">
      <SectionLabel text={c.contact.label} id="contact" />
      <div className="mt-14 grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.05] tracking-display">
            {c.contact.heading}
          </h2>
          <p className="mt-6 max-w-reading text-[16px] leading-[1.55] text-graphite/80">
            {c.contact.body}
          </p>
        </Reveal>
        <Reveal className="md:col-span-5">
          <div className="border-t hairline">
            <div className="border-b hairline py-6">
              <span className="label text-graphite/55">{c.contact.emailLabel}</span>
              <a
                href={`mailto:${c.contact.email}`}
                className="mt-2 block font-display text-[18px] font-bold tracking-display text-graphite underline-offset-4 hover:underline"
              >
                {c.contact.email}
              </a>
            </div>
            <div className="border-b hairline py-6">
              <span className="label text-graphite/55">{c.contact.addressLabel}</span>
              <p className="mt-2 text-[15px] leading-[1.6] text-graphite/80">{c.contact.address}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  const c = useContent();
  return (
    <footer className="border-t hairline">
      <div className="mx-auto flex max-w-page flex-col gap-6 px-6 py-12 md:flex-row md:items-end md:justify-between md:px-10">
        <Wordmark />
        <p className="text-[14px] text-graphite/70">{c.footer.line}</p>
        <p className="label text-graphite/50">
          © {new Date().getFullYear()} {c.footer.rights}
        </p>
      </div>
    </footer>
  );
}

/** Team page — leadership, Brandtech-style: name, role, bio, outbound profile. */
function TeamPage() {
  const c = useContent();
  const initials = (name: string) =>
    name
      .split(/\s+/)
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  return (
    <main id="main" className="mx-auto max-w-page px-6 pb-24 pt-32 md:px-10 md:pt-40">
      <SectionLabel text={c.team.label} id="team" />
      <Reveal>
        <h1 className="mt-10 max-w-[16ch] font-display text-[clamp(2.4rem,5.8vw,5rem)] font-bold leading-[1.04] tracking-display">
          {c.team.heading}
        </h1>
        <p className="mt-8 max-w-reading text-[17px] leading-[1.55] text-graphite/85">
          {c.team.intro}
        </p>
      </Reveal>

      <Reveal className="mt-14">
        <div className="photo h-[220px] w-full md:h-[320px]">
          <img
            src="/img/nature/misty-forest.jpg"
            alt="Mist rolling over a dark forested ridge, black and white"
            loading="lazy"
          />
        </div>
      </Reveal>

      <div className="mt-16 border-t hairline">
        {c.team.members.map((m) => (
          <Reveal key={m.name}>
            <div className="grid gap-6 border-b hairline py-12 md:grid-cols-12 md:items-start">
              <div className="md:col-span-2">
                <div className="flex h-24 w-24 items-center justify-center bg-wash md:h-28 md:w-28">
                  <span className="font-display text-[1.6rem] font-bold tracking-display text-graphite/70">
                    {initials(m.name)}
                  </span>
                </div>
              </div>
              <div className="md:col-span-3">
                <h2 className="font-display text-[clamp(1.5rem,2.8vw,2.1rem)] font-bold tracking-display">
                  {m.name}
                </h2>
                <span className="label mt-2 block text-orangetext">{m.role}</span>
              </div>
              <div className="md:col-span-5">
                {m.bio && (
                  <p className="max-w-reading text-[15px] leading-[1.6] text-graphite/80">
                    {m.bio}
                  </p>
                )}
              </div>
              <div className="md:col-span-2 md:text-right">
                {m.linkedin && (
                  <a
                    href={m.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label inline-block border-b border-graphite/40 pb-1 text-graphite/70 transition-colors hover:border-graphite hover:text-graphite"
                  >
                    {c.team.linkedinLabel} ↗
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </main>
  );
}

function HomePage() {
  return (
    <main id="main">
      <div id="top" />
      <Hero />
      <Marquee />
      <What />
      <Statement index={0} />
      <Standard />
      <Projects />
      <Work />
      <Statement index={1} />
      <Contact />
    </main>
  );
}

function Page() {
  const isTeam =
    typeof window !== "undefined" && window.location.pathname.replace(/\/+$/, "") === "/team";
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-graphite focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <GradientField />
      <Nav />
      {isTeam ? <TeamPage /> : <HomePage />}
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  );
}
