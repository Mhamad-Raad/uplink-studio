import { MouseGlow } from "@/components/motion/MouseGlow";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing, dirOf, type Locale } from "@/i18n/routing";
import { Navbar, type NavLabels } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/layout/SkipLink";
import { MotionPause } from "@/components/motion/MotionPause";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { motionHeadScript } from "@/components/motion/head-script";
import { pageMetadata } from "@/lib/seo";
import { loopScript } from "@/components/motion/loop-script";
import { visitScript } from "@/components/motion/visit-script";
import { fontVariables } from "../fonts";
import "../globals.css";

/** Umami Cloud (cookieless). Only loads when the website ID is set at build time. */
const UMAMI_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations("Meta");
  return pageMetadata(locale, "", t("title"), t("description"));
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations("Nav");
  const c = await getTranslations("Contact");
  const common = await getTranslations("Common");
  const wa = await getTranslations("WhatsApp");
  const labels: NavLabels = {
    label: t("label"),
    home: t("home"),
    links: [
      { n: "01", id: "solutions", label: t("solutions") },
      { n: "02", id: "process", label: t("process") },
      { n: "03", id: "work", label: t("work") },
      { n: "04", id: "services", label: t("services") },
    ],
    talk: t("talk"),
    talkMessage: wa("nav"),
    whatsapp: c("whatsapp"),
    call: c("call"),
    menuOpen: t("menuOpen"),
    menuClose: t("menuClose"),
    language: t("language"),
  };
  return (
    // The head script adds data-motion / data-intro before React hydrates.
    <html lang={locale} dir={dirOf(locale)} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionHeadScript }} />
        {UMAMI_ID && <script defer src="https://cloud.umami.is/script.js" data-website-id={UMAMI_ID} />}
      </head>
      <body className="overflow-x-clip">
        <MouseGlow />
        <SkipLink label={t("skip")} />
        <Navbar locale={locale} labels={labels} />
        {children}
        <Footer locale={locale} />
        <FloatingWhatsApp label={wa("label")} message={wa("float")} />
        <MotionPause label={common("pauseMotion")} />
        <script dangerouslySetInnerHTML={{ __html: loopScript }} />
        <script dangerouslySetInnerHTML={{ __html: visitScript }} />
      </body>
    </html>
  );
}
