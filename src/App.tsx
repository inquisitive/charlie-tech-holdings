import { useEffect, useRef, type ReactNode } from "react";
import { LangProvider, useContent, useLang } from "@/lib/lang-context";

/* ----------------------------------------------------------------------------
 * Charlie Tech Holdings — corporate site.
 * Corporate Identity Edition 03: white is a material, square not soft,
 * one orange element per view, quiet structure, no theatre.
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
    { href: "#what", label: c.nav.what },
    { href: "#standard", label: c.nav.standard },
    { href: "#projects", label: c.nav.projects },
    { href: "#contact", label: c.nav.contact },
  ];
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b hairline bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-page items-center justify-between px-6 md:px-10">
        <a href="#top" aria-label="Charlie Tech Holdings — top">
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

/** DM Mono section label with a hairline that runs to the page edge. */
function SectionLabel({ text, id }: { text: string; id?: string }) {
  return (
    <div id={id} className="flex items-center gap-4 scroll-mt-24">
      <span className="label text-orangetext">{text}</span>
      <span className="h-px flex-1 bg-rule" aria-hidden />
    </div>
  );
}

function Hero() {
  const c = useContent();
  return (
    <section className="mx-auto max-w-page px-6 pb-24 pt-36 md:px-10 md:pt-44">
      <SectionLabel text={c.hero.label} />
      <h1 className="mt-10 max-w-[14ch] font-display text-[clamp(2.6rem,7.2vw,6.2rem)] font-bold leading-[1.02] tracking-display">
        {c.hero.headline}
      </h1>
      <div className="mt-12 grid gap-10 md:grid-cols-12">
        <p className="max-w-reading text-[17px] leading-[1.55] text-graphite/85 md:col-span-7">
          {c.hero.sub}
        </p>
        <div className="md:col-span-5 md:justify-self-end md:text-right">
          <p className="label leading-[2] text-graphite/55">{c.hero.meta}</p>
        </div>
      </div>
    </section>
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
              className={`border-b hairline py-10 md:pr-12 ${i === 1 ? "md:border-l md:pl-12" : ""}`}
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
        <div className="mt-16 bg-wash p-8 md:p-12">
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

/** The one dark moment on the page: the Partnership Standard panel (section 01). */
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
            <div className="grid gap-4 py-10 md:grid-cols-12 md:items-baseline">
              <span className="font-mono text-[13px] text-graphite/45 md:col-span-1">{p.no}</span>
              <div className="md:col-span-4">
                <h3 className="font-display text-[clamp(1.5rem,2.8vw,2.2rem)] font-bold tracking-display">
                  {p.name}
                </h3>
                <span className="label mt-2 block text-graphite/55">{p.tag}</span>
              </div>
              <p className="text-[15px] leading-[1.6] text-graphite/80 md:col-span-5">{p.body}</p>
              <div className="md:col-span-2 md:text-right">
                {p.href ? (
                  <span className="label inline-block border-b border-orangetext pb-1 text-orangetext">
                    {c.projects.visit} ↗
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
                className="block border-b hairline transition-colors hover:bg-wash"
              >
                {inner}
              </a>
            </Reveal>
          ) : (
            <Reveal key={p.no}>
              <div className="border-b hairline">{inner}</div>
            </Reveal>
          );
        })}
      </div>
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

function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-graphite focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <div id="top" />
        <Hero />
        <What />
        <Standard />
        <Projects />
        <Contact />
      </main>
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
