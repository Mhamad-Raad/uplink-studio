import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { moreWork } from "@/content/more-work";
import { pick } from "@/lib/l10n";
import { pageMetadata } from "@/lib/seo";
import { CallButton, WhatsAppButton } from "@/components/ui/ContactButtons";
import { ArrowIcon } from "@/components/ui/icons";

export async function generateMetadata({ params }: PageProps<"/[locale]/work/more">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "MoreWork" });
  return pageMetadata(locale, "/work/more", `${t("title")} · Uplink Studio`, t("metaDescription"));
}

export default async function MoreWorkPage({ params }: PageProps<"/[locale]/work/more">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations("MoreWork");
  const cs = await getTranslations("CaseStudy");
  const c = await getTranslations("Common");
  const w = await getTranslations("WhatsApp");

  return (
    <main id="main" className="mx-auto max-w-[920px] px-(--gutter) pt-20 pb-25">
      <a
        href={`/${locale}#work`}
        className="inline-flex min-h-11 items-center gap-2 font-mono text-sm text-text-3 no-underline hover:text-text"
      >
        <ArrowIcon size={14} className="rotate-180" />
        {cs("back")}
      </a>
      <p className="label mt-8 text-sm text-accent">
        <span dir="ltr">+{moreWork.length}</span>
      </p>
      <h1 className="headline mt-4 text-[clamp(40px,6vw,84px)]">{t("title")}</h1>
      <p className="mt-6 text-xl text-text-2">{t("lead")}</p>

      <ol className="mt-14 flex flex-col gap-6">
        {moreWork.map((m, i) => (
          <li
            key={m.id}
            id={m.id}
            className="spot rounded-card border border-line bg-surface p-[clamp(24px,4vw,40px)]"
          >
            <p className="font-mono text-sm text-text-4">
              <span dir="ltr">
                {String(i + 1).padStart(2, "0")} / {String(moreWork.length).padStart(2, "0")}
              </span>
            </p>
            <h2 className="mt-3 text-[clamp(26px,3vw,34px)] leading-tight font-bold">
              {pick(m.title, locale)}
            </h2>
            <p className="mt-3 text-lg text-text-2">{pick(m.summary, locale)}</p>

            <div className="mt-6 grid gap-6 md:grid-cols-[3fr_2fr]">
              <div>
                <h3 className="label text-[13px] text-accent">{t("features")}</h3>
                <ul className="mt-3 space-y-2">
                  {m.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-[17px] font-medium">
                      <span aria-hidden="true" className="size-2 shrink-0 bg-accent" />
                      {pick(f, locale)}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="label text-[13px] text-text-4">{t("tech")}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {m.tech.map((x) => (
                    <li
                      key={x}
                      className="rounded-full border border-line-strong px-3 py-1 font-mono text-sm text-text-2"
                    >
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {m.demos.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-6">
                {m.demos.map((d) => (
                  <a
                    key={d.url}
                    href={d.url}
                    target="_blank"
                    rel="noopener"
                    data-umami-event="demo_click"
                    data-umami-event-slug={`more-${m.id}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-5 font-medium no-underline hover:border-accent"
                  >
                    {t("demo")}
                    {m.demos.length > 1 && <> · {pick(d.label, locale)}</>}
                    <ArrowIcon size={14} />
                  </a>
                ))}
                <span className="text-sm text-text-3">{t("demoNote")}</span>
              </div>
            )}
          </li>
        ))}
      </ol>

      <section className="mt-20 rounded-panel border border-line bg-surface p-[clamp(24px,4vw,48px)] text-center">
        <h2 className="headline text-[clamp(32px,4vw,52px)]">{cs("cta")}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-text-2">{cs("ctaLead")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <WhatsAppButton source="case-study" message={w("hero")}>
            {c("whatsapp")}
          </WhatsAppButton>
          <CallButton source="case-study">{c("call")}</CallButton>
        </div>
      </section>
    </main>
  );
}
