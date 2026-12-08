import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { steps } from "@/content/steps";
import { pick } from "@/lib/l10n";

export async function Process({ locale }: { locale: Locale }) {
  const t = await getTranslations("Process");
  return (
    <section id="process" className="mx-auto max-w-content px-(--gutter) pt-35">
      <h2 data-reveal="" className="headline text-[clamp(40px,5.6vw,84px)]">
        {t("title")}
      </h2>
      <div
        aria-hidden="true"
        className="process-line mt-12 h-[3px] bg-linear-to-r from-purple via-accent to-text rtl:bg-linear-to-l"
      />
      <ol className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-7">
        {steps.map((s, i) => (
          <li key={s.n} data-reveal="" style={{ "--i": i } as CSSProperties}>
            <span aria-hidden="true" className="font-mono text-5xl text-accent">
              {s.n}
            </span>
            <h3 className="mt-3.5 text-[26px] font-bold">{pick(s.title, locale)}</h3>
            <p className="mt-2 text-[17px] text-text-3">{pick(s.text, locale)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
