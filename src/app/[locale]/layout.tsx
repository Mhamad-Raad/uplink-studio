import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing, dirOf, type Locale } from "@/i18n/routing";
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
  return (
    <html lang={locale} dir={dirOf(locale)} className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
