import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { industries } from "@/content/industries";
import { pick } from "@/lib/l10n";
import { SolutionsPicker, type PickerItem } from "./SolutionsPicker";

export async function Solutions({ locale }: { locale: Locale }) {
  const t = await getTranslations("Solutions");
  const items: PickerItem[] = industries.map((i) => ({
    id: i.id,
    label: pick(i.label, locale),
    problem: pick(i.problem, locale),
    builds: i.builds.map((b) => pick(b, locale)),
    proof: i.proof && {
      text: pick(i.proof, locale),
      href: i.proofProject ? `/${locale}/work/${i.proofProject}` : undefined,
    },
    whatsappMessage: pick(i.whatsappMessage, locale),
  }));

  return (
    <section id="solutions" className="mx-auto max-w-content px-(--gutter) pt-25">
      <div className="flex flex-wrap items-center gap-12">
        <h2 data-reveal="" className="headline min-w-0 flex-[1_1_600px] text-[clamp(40px,5.6vw,84px)]">
          {t.rich("title", { em: (chunks) => <em className="text-accent">{chunks}</em> })}
        </h2>
        <div aria-hidden="true" data-loop="" className="grid size-[180px] shrink-0 grid-cols-3 gap-2.5">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className="seq-blink bg-purple-darker" style={{ animationDelay: `${i * 0.3}s` }} />
          ))}
        </div>
      </div>
      <p className="mt-7 max-w-[680px] text-xl text-text-2">{t("lead")}</p>
      <SolutionsPicker
        items={items}
        labels={{
          tablist: t("tablist"),
          problem: t("problem"),
          build: t("build"),
          next: t("next"),
          ask: t("ask"),
        }}
      />
    </section>
  );
}
