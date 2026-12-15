import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { faq } from "@/content/faq";
import { pick } from "@/lib/l10n";
import { jsonLd } from "@/lib/structured-data";
import { WhatsAppButton } from "@/components/ui/ContactButtons";
import { ArrowIcon } from "@/components/ui/icons";

/** Questions and answers. Native <details> sharing one name, so only one is open at a time, with no JavaScript. */
export async function Faq({ locale }: { locale: Locale }) {
  const t = await getTranslations("Faq");
  const c = await getTranslations("Common");
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: pick(f.q, locale),
      acceptedAnswer: { "@type": "Answer", text: pick(f.a, locale) },
    })),
  };

  return (
    <section id="faq" className="mx-auto max-w-content px-(--gutter) pt-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />
      <div className="grid gap-12 nav:grid-cols-[2fr_3fr] nav:gap-16">
        <div className="flex flex-col gap-8 nav:sticky nav:top-28 nav:self-start">
          <div>
            <p className="label text-sm text-accent">{t("label")}</p>
            <h2 data-reveal="" className="headline mt-3.5 text-[clamp(40px,5vw,72px)]">
              {t("title1")}
              <br />
              <em className="text-accent not-italic">{t("title2")}</em>
            </h2>
            <p className="mt-5 max-w-[420px] text-lg text-text-3">{t("lead")}</p>
          </div>
          <div
            data-reveal=""
            style={{ "--i": 1 } as CSSProperties}
            className="spot hidden flex-col items-start gap-4 rounded-card border border-line bg-surface p-7 nav:flex"
          >
            <p className="text-xl font-bold">{t("askTitle")}</p>
            <p className="text-text-3">{t("askText")}</p>
            <WhatsAppButton source="faq" message={t("askMessage")} size="md">
              {c("whatsapp")}
            </WhatsAppButton>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {faq.map((f, i) => (
            <details
              key={i}
              name="faq"
              open={i === 0}
              data-reveal=""
              style={{ "--i": i % 3 } as CSSProperties}
              className="faq-item spot rounded-card border border-line bg-surface"
            >
              <summary className="flex min-h-16 cursor-pointer items-center gap-5 px-6 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                <span aria-hidden="true" dir="ltr" className="font-mono text-sm text-text-4">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 text-[clamp(18px,1.6vw,21px)] leading-snug font-bold">
                  {pick(f.q, locale)}
                </span>
                <span
                  aria-hidden="true"
                  className="faq-plus grid size-9 shrink-0 place-items-center rounded-full border border-line-strong text-accent"
                >
                  <svg
                    viewBox="0 0 16 16"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M8 2v12M2 8h12" />
                  </svg>
                </span>
              </summary>
              <div className="faq-answer">
                <div className="px-6 pb-6 phone:ps-[calc(1.5rem+2.4em+1.25rem)]">
                  <p className="text-[17px] leading-relaxed text-text-2">{pick(f.a, locale)}</p>
                  {f.link && (
                    <a
                      href={`/${locale}${f.link.path}`}
                      className="mt-3 inline-flex min-h-11 items-center gap-2 font-medium text-accent underline-offset-4 hover:underline"
                    >
                      {pick(f.link.label, locale)}
                      <ArrowIcon size={14} />
                    </a>
                  )}
                </div>
              </div>
            </details>
          ))}

          {/* Phones: the WhatsApp box comes after the questions. */}
          <div className="spot mt-5 flex flex-col items-start gap-4 rounded-card border border-line bg-surface p-6 nav:hidden">
            <p className="text-xl font-bold">{t("askTitle")}</p>
            <p className="text-text-3">{t("askText")}</p>
            <WhatsAppButton source="faq" message={t("askMessage")} size="md">
              {c("whatsapp")}
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
