import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { quotes } from "@/content/quotes";
import { pick } from "@/lib/l10n";

/** Client quotes, anonymous. Hidden when there are none. */
export async function Quotes({ locale }: { locale: Locale }) {
  if (quotes.length === 0) return null;
  const t = await getTranslations("Quotes");
  return (
    <section id="quotes" className="mx-auto max-w-content px-(--gutter) pt-32">
      <p className="label text-sm text-accent">{t("label")}</p>
      <h2 data-reveal="" className="headline mt-3.5 text-[clamp(40px,5vw,72px)]">
        {t("title1")} <em className="text-accent not-italic">{t("title2")}</em>
      </h2>
      <ul className="mt-12 grid gap-5 nav:grid-cols-2">
        {quotes.map((q, i) => (
          <li
            key={i}
            data-reveal=""
            style={{ "--i": i } as CSSProperties}
            className="spot relative flex flex-col justify-between gap-10 overflow-hidden rounded-card border border-line bg-surface p-8 phone:p-10"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 48 36"
              width="44"
              height="33"
              className="text-accent"
              fill="currentColor"
            >
              <path d="M0 36V22C0 9.5 6.5 2 19 0l2 5.5C13.5 7.5 10 12 10 18h9v18H0zm27 0V22C27 9.5 33.5 2 46 0l2 5.5C40.5 7.5 37 12 37 18h9v18H27z" />
            </svg>
            <blockquote className="text-[clamp(22px,2.2vw,30px)] leading-snug font-medium text-text">
              {pick(q.text, locale)}
            </blockquote>
            <p className="font-mono text-sm text-text-3">{pick(q.who, locale)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
