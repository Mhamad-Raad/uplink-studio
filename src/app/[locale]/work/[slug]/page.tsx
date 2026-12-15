import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { projectBySlug, projects } from "@/content/projects";
import { caseStudyBodies } from "@/content/work";
import { pick } from "@/lib/l10n";
import { pageMetadata } from "@/lib/seo";
import { caseStudyJsonLd, jsonLd } from "@/lib/structured-data";
import { CallButton, WhatsAppButton } from "@/components/ui/ContactButtons";
import { ArrowIcon } from "@/components/ui/icons";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/work/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return {};
  return pageMetadata(
    locale as Locale,
    `/work/${slug}`,
    `${pick(p.client, locale as Locale)} · Uplink Studio`,
    pick(p.summary, locale as Locale),
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/[locale]/work/[slug]">) {
  const { slug } = await params;
  const locale = (await params).locale as Locale;
  const p = projectBySlug(slug);
  if (!p) notFound();

  const t = await getTranslations("CaseStudy");
  const c = await getTranslations("Common");
  const Body = caseStudyBodies[slug] ? (await caseStudyBodies[slug][locale]()).default : null;
  const client = pick(p.client, locale);

  return (
    <main id="main" className="mx-auto max-w-[920px] px-(--gutter) pt-20 pb-25">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(caseStudyJsonLd(p, locale)) }}
      />
      <a
        href={`/${locale}#work`}
        className="inline-flex min-h-11 items-center gap-2 font-mono text-sm text-text-3 no-underline hover:text-text"
      >
        <ArrowIcon size={14} className="rotate-180" />
        {t("back")}
      </a>
      <p className="label mt-8 text-sm text-accent">
        {pick(p.label, locale)}
        {p.tag && <> · {pick(p.tag, locale)}</>}
      </p>
      <h1 className="headline mt-4 text-[clamp(40px,6vw,84px)]">{client}</h1>
      <p className="mt-6 text-xl text-text-2">{pick(p.summary, locale)}</p>
      {p.demo && (
        <div className="mt-8 flex flex-col items-start gap-3">
          <a
            href={p.demo.url}
            target="_blank"
            rel="noopener"
            data-umami-event="demo_click"
            data-umami-event-slug={slug}
            className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-accent px-6 font-bold text-bg no-underline transition-colors hover:bg-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {t("demo")}
            <ArrowIcon size={16} />
          </a>
          <p className="text-sm text-text-3">
            {t("demoNote")}{" "}
            <span dir="ltr" className="font-mono whitespace-nowrap text-text-2">
              {p.demo.email} · {p.demo.password}
            </span>
          </p>
        </div>
      )}

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <section className="spot rounded-card border border-line bg-surface p-8">
          <h2 className="label text-sm text-text-4">{t("problem")}</h2>
          <p className="mt-3 text-2xl leading-snug font-bold">{pick(p.problem, locale)}</p>
        </section>
        <section className="spot rounded-card border border-line bg-surface p-8">
          <h2 className="label text-sm text-accent">{t("built")}</h2>
          <ul className="mt-4 space-y-2.5">
            {p.built.map((b, i) => (
              <li key={i} className="flex items-center gap-3 text-lg font-medium">
                <span aria-hidden="true" className="size-2.5 shrink-0 bg-accent" />
                {pick(b, locale)}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {p.result && (
        <section className="mt-6 rounded-card border border-accent-deep bg-accent-deep p-8">
          <h2 className="label text-sm text-[#d6c8ff]">{t("result")}</h2>
          <p className="mt-3 text-2xl font-bold">{pick(p.result, locale)}</p>
        </section>
      )}

      {p.images.length > 0 && (
        <div className="mt-10 grid gap-6">
          {p.images.map((img) => (
            <ResponsiveImage
              key={img.src}
              src={img.src}
              alt={pick(img.alt, locale)}
              className="rounded-card border border-line"
            />
          ))}
        </div>
      )}

      {Body && (
        <div className="mt-6">
          <Body />
        </div>
      )}

      {/* Umami "case_study_view": waits for the deferred tracker (up to 10 s), then sends once. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){var n=0,t=setInterval(function(){if(window.umami){clearInterval(t);umami.track("case_study_view",{slug:${JSON.stringify(slug)}})}else if(++n>40)clearInterval(t)},250)})()`,
        }}
      />
      <section className="mt-20 rounded-panel border border-line bg-surface p-[clamp(24px,4vw,48px)] text-center">
        <h2 className="headline text-[clamp(32px,4vw,52px)]">{t("cta")}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-text-2">{t("ctaLead")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <WhatsAppButton source="case-study" message={t("whatsappMessage", { client })}>
            {c("whatsapp")}
          </WhatsAppButton>
          <CallButton source="case-study">{c("call")}</CallButton>
        </div>
      </section>
    </main>
  );
}
