import { useLang } from "@/lib/lang-context";
import { CONTENT } from "@/data/siteContent";

/**
 * Compact EN / 中文 switch, fixed top-right. `aria-label` announces the target
 * language; the visible label shows the language you'll switch TO.
 */
export function LanguageToggle() {
  const { lang, toggle } = useLang();
  const label = CONTENT[lang].toggleLabel; // the OTHER language
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={lang === "en" ? "切换到中文" : "Switch to English"}
      className="inline-flex items-center gap-2 rounded-full border border-ivory/20 bg-space/70 px-4 py-2 font-grotesk text-[12px] uppercase tracking-wide2 text-ivory/80 backdrop-blur-sm transition-colors duration-200 ease-archive hover:border-ivory/40 hover:text-ivory"
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-rocket" />
      {label}
    </button>
  );
}
