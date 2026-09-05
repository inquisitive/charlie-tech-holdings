import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { CONTENT, type Lang, type SiteContent } from "@/data/siteContent";

/**
 * Language state for the whole page. Defaults to English, remembers the
 * visitor's choice for the session, and keeps <html lang> in sync for
 * accessibility. `useContent()` returns the copy for the active language.
 */
interface LangState {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
}

const LangContext = createContext<LangState | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
  }, [lang]);

  const toggle = useCallback(() => setLang((l) => (l === "en" ? "zh" : "en")), []);

  const value = useMemo(() => ({ lang, setLang, toggle }), [lang, toggle]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangState {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within <LangProvider>");
  return ctx;
}

/** Copy for the active language. */
export function useContent(): SiteContent {
  const { lang } = useLang();
  return CONTENT[lang];
}
