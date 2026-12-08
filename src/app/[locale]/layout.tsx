import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing, dirOf, type Locale } from "@/i18n/routing";
import { Navbar, type NavLabels } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/layout/SkipLink";
import { fontVariables } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
export const dynamicParams = false;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Meta");
  return { title: t("title"), description: t("description") };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations("Nav");
  const c = await getTranslations("Contact");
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
    talkMessage: c("whatsappMessage"),
    menuOpen: t("menuOpen"),
    menuClose: t("menuClose"),
    language: t("language"),
  };
  return (
    <html lang={locale} dir={dirOf(locale)} className={fontVariables}>
      <body className="overflow-x-clip">
        <SkipLink label={t("skip")} />
        <Navbar locale={locale} labels={labels} />
        {children}
        <Footer locale={locale} />
      </body>
    </html>
  );
}
