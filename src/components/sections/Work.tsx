import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { projects } from "@/content/projects";
import { orders } from "@/content/orders";
import { moreWork } from "@/content/more-work";
import { pick } from "@/lib/l10n";
import { ArrowIcon } from "@/components/ui/icons";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export async function Work({ locale }: { locale: Locale }) {
  const t = await getTranslations("Work");
  const live = await getTranslations("Live");
  const featured = projects.filter((p) => p.featured).sort((a, b) => a.order - b.order);
  const total = String(featured.length).padStart(2, "0");
  const statuses = [
    { label: live("new"), color: "text-live" },
    { label: live("cooking"), color: "text-warn" },
    { label: live("cooking"), color: "text-warn" },
    { label: live("ready"), color: "text-[#d6c8ff]" },
  ];

  return (
    <section id="work" className="mx-auto max-w-content px-(--gutter) pt-35">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 data-reveal="" className="headline text-[clamp(40px,5.6vw,84px)]">
          {t("title1")}
          <br />
          <em className="text-accent">{t("title2")}</em>
        </h2>
        <p className="max-w-[380px] text-lg text-text-3">{t("lead")}</p>
      </div>

      <div className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(100%,520px),1fr))] gap-6">
        {featured.map((p, i) => {
          const deep = p.slug === "restaurant-order-system";
          return (
            <article
              key={p.slug}
              data-reveal=""
              style={{ "--i": i % 2 } as CSSProperties}
              className={`work-card spot flex flex-col gap-4.5 rounded-card border p-9 ${
                deep ? "border-accent-deep bg-accent-deep text-[#f5f2ff]" : "border-line bg-surface"
              }`}
            >
              <div
                className={`flex justify-between gap-4 font-mono text-sm ${deep ? "text-[#d6c8ff]" : "text-text-3"}`}
              >
                <span className="label">
                  <span dir="ltr">
                    {String(i + 1).padStart(2, "0")} / {total}
                  </span>{" "}
                  · {pick(p.label, locale)}
                </span>
                {p.tag && <span className="label">{pick(p.tag, locale)}</span>}
              </div>
              {p.headlineNumber && (
                <p
                  className={`headline text-[clamp(72px,8vw,112px)] leading-none ${deep ? "" : "text-accent"}`}
                  dir="auto"
                >
                  {pick(p.headlineNumber, locale)}
                </p>
              )}
              <h3 className="text-[32px] leading-[1.2] font-bold">{pick(p.client, locale)}</h3>
              <p className={`text-lg ${deep ? "text-[#e9e2ff]" : "text-text-2"}`}>
                {pick(p.summary, locale)}
              </p>
              {deep ? (
                <ul className="flex flex-col gap-2 rounded-[18px] bg-bg/35 p-3.5 font-mono text-[15px]">
                  {orders.slice(0, 4).map((o, j) => (
                    <li
                      key={j}
                      className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 rounded-[10px] bg-[rgba(245,242,255,0.08)] px-3.5 py-2 phone:grid-cols-[auto_1fr_auto]"
                    >
                      <span>{pick(o.table, locale)}</span>
                      <span className="order-last col-span-2 text-[#d6c8ff] phone:order-none phone:col-span-1">
                        {pick(o.items, locale)}
                      </span>
                      <span className={statuses[j].color}>{statuses[j].label}</span>
                    </li>
                  ))}
                </ul>
              ) : p.images[0] ? (
                <div className="overflow-hidden rounded-[18px] border border-line-strong">
                  <ResponsiveImage
                    src={p.images[0].src}
                    alt={pick(p.images[0].alt, locale)}
                    sizes="(min-width: 1180px) 560px, (min-width: 600px) 90vw, 100vw"
                  />
                </div>
              ) : null}
              <a
                href={`/${locale}/work/${p.slug}`}
                className={`mt-auto inline-flex min-h-11 items-center gap-2 self-start font-medium underline-offset-4 hover:underline ${deep ? "" : "text-accent"}`}
              >
                {t("more")}
                <span className="sr-only">: {pick(p.client, locale)}</span>
                <ArrowIcon size={16} />
              </a>
            </article>
          );
        })}
        <article
          data-reveal=""
          className="work-card spot col-span-full flex flex-col gap-6 rounded-card border border-line bg-surface p-9 nav:flex-row nav:items-center nav:gap-12"
        >
          <p className="headline shrink-0 text-[clamp(72px,8vw,112px)] leading-none text-accent">
            <span dir="ltr">+{moreWork.length}</span>
          </p>
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <p className="label font-mono text-sm text-text-3">{t("moreLabel")}</p>
            <h3 className="text-[28px] leading-[1.2] font-bold">{t("moreTitle")}</h3>
            <ul className="flex flex-wrap gap-2">
              {moreWork.map((m) => (
                <li
                  key={m.id}
                  className="rounded-full border border-line-strong px-3.5 py-1.5 text-[15px] text-text-2"
                >
                  {pick(m.title, locale)}
                </li>
              ))}
            </ul>
          </div>
          <a
            href={`/${locale}/work/more`}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start font-medium text-accent underline-offset-4 hover:underline nav:self-center"
          >
            {t("moreLink")}
            <ArrowIcon size={16} />
          </a>
        </article>
      </div>
    </section>
  );
}
