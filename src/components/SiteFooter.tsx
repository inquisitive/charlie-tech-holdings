import { useContent } from "@/lib/lang-context";

export function SiteFooter() {
  const { brand, footer } = useContent();
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-ivory/10 px-6 py-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-grotesk text-[12px] uppercase tracking-wide2 text-ivory/70">{brand}</p>
          <p className="mt-2 max-w-sm font-grotesk text-[13px] leading-relaxed text-ivory/45">{footer.tagline}</p>
        </div>
        <p className="font-grotesk text-[12px] tracking-wide2 text-ivory/40">
          © {year} · {footer.rights}
        </p>
      </div>
    </footer>
  );
}
