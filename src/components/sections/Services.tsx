import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { services } from "@/content/services";
import { pick } from "@/lib/l10n";

export async function Services({ locale }: { locale: Locale }) {
  const t = await getTranslations("Services");
  const groups = [
    { id: "build", label: t("build") },
    { id: "connect", label: t("connect") },
  ] as const;
  return (
    <section id="services" className="mx-auto max-w-content px-(--gutter) pt-32">
      <h2 data-reveal="" className="headline text-[clamp(40px,5.6vw,84px)]">
        {t("title")}
      </h2>
      <div className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(100%,520px),1fr))] gap-14">
        {groups.map((g) => (
          <div key={g.id}>
            <h3 className="label border-b-2 border-accent pb-4 text-base text-accent">{g.label}</h3>
            <ul>
              {services
                .filter((s) => s.group === g.id)
                .map((s, i) => (
                  <li
                    key={s.n}
                    data-reveal=""
                    style={{ "--i": i } as CSSProperties}
                    className="flex gap-5 border-b border-line py-5.5"
                  >
                    <span aria-hidden="true" className="pt-1.5 font-mono text-base text-text-4">
                      {s.n}
                    </span>
                    <div>
                      <h4 className="text-[26px] leading-tight font-bold">
                        <bdi lang="en">{pick(s.title, locale)}</bdi>
                      </h4>
                      <p className="mt-1.5 text-[17px] text-text-3">{pick(s.text, locale)}</p>
                    </div>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
