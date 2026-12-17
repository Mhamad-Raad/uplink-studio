import type { CSSProperties } from "react";
import type { Locale } from "@/i18n/routing";
import { facts } from "@/content/facts";
import { pick } from "@/lib/l10n";
import { formatNumber } from "@/lib/format";

export function Facts({ locale }: { locale: Locale }) {
  return (
    <section className="mx-auto max-w-content px-(--gutter) pt-30">
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-6">
        {facts.map((f, i) => (
          <li
            key={f.title.en}
            data-reveal=""
            style={{ "--i": i } as CSSProperties}
            className="border-t-2 border-line py-8"
          >
            <p className="headline text-[clamp(80px,9vw,130px)] leading-none text-accent">
              {formatNumber(locale, f.n)}
            </p>
            <p className="mt-2.5 text-2xl font-bold">{pick(f.title, locale)}</p>
            <p className="mt-1.5 font-mono text-[15px] text-text-3">{pick(f.text, locale)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
