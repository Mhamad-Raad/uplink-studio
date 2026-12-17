import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { pick } from "@/lib/l10n";
import { prettyPhone } from "@/lib/phone";
import { telLink, whatsappLink } from "@/lib/whatsapp";
import { ArrowIcon, ChatIcon, MailIcon, PhoneIcon } from "@/components/ui/icons";
import { LogoMark } from "./Logo";

const link =
  "inline-flex min-h-11 items-center gap-2.5 text-text-2 no-underline underline-offset-4 transition-colors hover:text-accent";

/** Squares from the logo, breaking apart into the corner. 0 = empty; higher = stronger. Decorative. */
const pixels = [
  [0, 1, 0, 2, 1, 3, 4, 3],
  [0, 0, 1, 0, 2, 1, 3, 4],
  [0, 0, 0, 1, 0, 2, 0, 3],
  [0, 0, 0, 0, 1, 0, 1, 2],
];
const pixelColor = ["", "bg-purple-darker", "bg-purple-dark", "bg-purple", "bg-accent"];

function Column({ title, label, children }: { title: string; label?: boolean; children: ReactNode }) {
  const body = (
    <>
      <p className="label text-sm text-text-3">{title}</p>
      <ul className="mt-3">{children}</ul>
    </>
  );
  return label ? <nav aria-label={title}>{body}</nav> : <div>{body}</div>;
}

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations("Footer");
  const nav = await getTranslations("Nav");
  const c = await getTranslations("Common");
  const faq = await getTranslations("Faq");
  const work = await getTranslations("Work");
  const wa = await getTranslations("WhatsApp");
  const home = `/${locale}`;
  const sections = [
    { id: "solutions", label: nav("solutions") },
    { id: "process", label: nav("process") },
    { id: "work", label: nav("work") },
    { id: "services", label: nav("services") },
    { id: "faq", label: faq("label") },
    { id: "contact", label: t("contact") },
  ];
  const featured = projects.filter((p) => p.featured).sort((a, b) => a.order - b.order);

  return (
    <footer className="spot relative overflow-hidden rounded-t-panel border-t border-line bg-surface">
      <div aria-hidden="true" className="absolute end-0 top-0 grid grid-cols-8 gap-1 phone:gap-1.5">
        {pixels.flat().map((p, i) => (
          <span key={i} className={`size-3.5 phone:size-6 ${pixelColor[p]}`} />
        ))}
      </div>

      <div className="relative mx-auto max-w-content px-(--gutter) pt-20 pb-24 nav:pt-24 nav:pb-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 nav:grid-cols-[2fr_1fr_1fr_1.2fr] nav:gap-x-10">
          <div className="col-span-2 nav:col-span-1">
            <a href={`${home}#top`} className="inline-flex items-center gap-4 no-underline">
              <LogoMark size={60} gap={6} />
              <span dir="ltr" className="flex flex-col gap-1.5 [font-family:var(--font-grotesk)]">
                <span className="text-[34px] leading-none font-bold tracking-[-1px]">Uplink</span>
                <span className="text-[13px] leading-none font-medium tracking-[7px] text-accent">
                  STUDIO
                </span>
              </span>
              <span className="sr-only">{nav("home")}</span>
            </a>
            <p className="mt-7 max-w-[320px] text-xl leading-snug font-bold">{t("tagline")}</p>
            <p className="mt-2 text-text-3">{site.cities.map((x) => pick(x, locale)).join(" · ")}</p>
          </div>

          <Column title={t("explore")} label>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`${home}#${s.id}`} className={link}>
                  {s.label}
                </a>
              </li>
            ))}
          </Column>

          <Column title={t("projects")} label>
            {featured.map((p) => (
              <li key={p.slug}>
                <a href={`${home}/work/${p.slug}`} className={link}>
                  {pick(p.client, locale)}
                </a>
              </li>
            ))}
            <li>
              <a href={`${home}/work/more`} className={link}>
                {work("moreLabel")}
              </a>
            </li>
          </Column>

          <div className="col-span-2 nav:col-span-1">
            <Column title={t("contact")}>
              <li>
                <a
                  href={whatsappLink(site.whatsapp, wa("float"))}
                  target="_blank"
                  rel="noopener"
                  data-umami-event="whatsapp_click"
                  data-umami-event-source="footer"
                  className={link}
                >
                  <ChatIcon size={18} />
                  {c("whatsapp")}
                </a>
              </li>
              <li>
                <a
                  href={telLink(site.phone)}
                  data-umami-event="call_click"
                  data-umami-event-source="footer"
                  className={link}
                >
                  <PhoneIcon size={18} />
                  <bdi dir="ltr">{prettyPhone(site.phone)}</bdi>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className={`${link} break-all`}>
                  <MailIcon size={18} className="shrink-0" />
                  <bdi>{site.email}</bdi>
                </a>
              </li>
            </Column>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-line pt-5 text-sm text-text-3">
          <bdi>{t("rights", { year: String(new Date().getFullYear()) })}</bdi>
          <div className="flex flex-wrap items-center gap-x-8">
            <a href={`${home}/privacy`} className={link}>
              {t("privacy")}
            </a>
            {/* "#top" needs no element: browsers scroll to the top of any page. */}
            <a href="#top" className={link}>
              {t("top")}
              <ArrowIcon size={14} className="-rotate-90 rtl:rotate-90" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
