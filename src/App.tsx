import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MotionProvider, useMotion } from "@/lib/motion-context";
import { LangProvider } from "@/lib/lang-context";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { Preloader } from "@/components/Preloader";
import { Intro } from "@/components/Intro";
import { Hero } from "@/components/Hero";
import { Philosophy } from "@/components/Philosophy";
import { Ecosystem } from "@/components/Ecosystem";
import { OperateMetrics } from "@/components/OperateMetrics";
import { Entities } from "@/components/Entities";
import { Contact } from "@/components/Contact";
import { SiteFooter } from "@/components/SiteFooter";
import { SkipMotionButton } from "@/components/ui/SkipMotionButton";
import { LanguageToggle } from "@/components/ui/LanguageToggle";

function Experience() {
  const { motionOff } = useMotion();
  const [loading, setLoading] = useState(true);

  useSmoothScroll();

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ivory focus:px-4 focus:py-2 focus:font-grotesk focus:text-sm focus:text-space"
      >
        Skip to content
      </a>

      <AnimatePresence>
        {loading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: motionOff ? 0.01 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Preloader onDone={() => setLoading(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed controls */}
      <div className="fixed right-4 top-4 z-[95]">
        <LanguageToggle />
      </div>
      <div className="fixed bottom-4 right-4 z-[90]">
        <SkipMotionButton />
      </div>

      <main id="main">
        <Intro />
        <Hero />
        <Philosophy />
        <Ecosystem />
        <OperateMetrics />
        <Entities />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}

export default function App() {
  return (
    <MotionProvider>
      <LangProvider>
        <Experience />
      </LangProvider>
    </MotionProvider>
  );
}
