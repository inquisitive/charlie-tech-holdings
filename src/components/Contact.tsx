import { useState } from "react";
import { useContent } from "@/lib/lang-context";
import { SectionLabel } from "./ui/SectionLabel";

/** Closing call-to-action — enquiry email + office address. */
export function Contact() {
  const { contact } = useContent();
  const [qrMissing, setQrMissing] = useState(false);
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-ivory/10 px-6 py-28 md:py-40"
    >
      <SectionLabel>{contact.sectionLabel}</SectionLabel>
      <div className="absolute inset-0" aria-hidden>
        <div className="orbital-field absolute inset-0 opacity-25" />
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(60% 60% at 50% 40%, rgba(216,33,42,0.10) 0%, transparent 70%)" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <h2 id="contact-heading" className="text-balance display-tight text-[clamp(2rem,6vw,4rem)] font-normal text-ivory">
          {contact.heading}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-pretty font-grotesk text-base leading-relaxed text-ivory/70">
          {contact.body}
        </p>

        <div className="mt-10">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center rounded-full bg-rocket px-8 py-4 font-grotesk text-[13px] uppercase tracking-wide2 text-ivory transition-transform duration-200 ease-archive hover:-translate-y-0.5"
          >
            {contact.cta}
          </a>
        </div>

        <div className="mx-auto mt-14 grid max-w-2xl gap-8 border-t border-ivory/10 pt-10 text-left sm:grid-cols-2">
          <div>
            <p className="font-grotesk text-[11px] uppercase tracking-wide2 text-ivory/40">{contact.emailLabel}</p>
            <a
              href={`mailto:${contact.email}`}
              className="mt-2 inline-block font-grotesk text-[15px] text-ivory/85 underline-offset-4 hover:underline"
            >
              {contact.email}
            </a>

            {/* WeChat — the supplied QR is a dark-mode export (white modules on a
                black quiet zone), so it sits directly on the section background
                with a hairline frame rather than on an ivory card. */}
            <div className="mt-8">
              <p className="font-grotesk text-[11px] uppercase tracking-wide2 text-ivory/40">
                {contact.wechatLabel}
              </p>
              {qrMissing ? (
                // Placeholder so the layout never breaks before the PNG is dropped in.
                <div
                  aria-hidden
                  className="mt-3 grid h-[152px] w-[152px] place-items-center rounded-[6px] border border-dashed border-ivory/25 font-grotesk text-[11px] uppercase tracking-wide2 text-ivory/30"
                >
                  {contact.wechatLabel}
                </div>
              ) : (
                <div className="mt-3 inline-block rounded-[6px] border border-ivory/10 bg-black p-2">
                  <img
                    src="/images/wechat-qr.png"
                    alt={`${contact.wechatLabel} QR code — ${contact.wechatHint}`}
                    width={512}
                    height={502}
                    loading="lazy"
                    onError={() => setQrMissing(true)}
                    className="block h-auto w-40"
                  />
                </div>
              )}
              <p className="mt-2 font-grotesk text-[12px] tracking-wide2 text-ivory/50">
                {contact.wechatHint}
              </p>
            </div>
          </div>
          <div>
            <p className="font-grotesk text-[11px] uppercase tracking-wide2 text-ivory/40">{contact.addressLabel}</p>
            <address className="mt-2 not-italic font-grotesk text-[15px] leading-relaxed text-ivory/85">
              {contact.address}
            </address>
          </div>
        </div>
      </div>
    </section>
  );
}
