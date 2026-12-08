import { Vazirmatn, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { routing, dirOf, type Locale } from "@/i18n/routing";
import "../globals.css";

const vazirmatn = Vazirmatn({ subsets: ["arabic"], variable: "--font-vazirmatn", preload: false });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", preload: false });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-jb", preload: false });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
export const dynamicParams = false;

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  const rtl = dirOf(locale) === "rtl";
  const fonts = rtl ? `${vazirmatn.variable} ${mono.variable}` : `${grotesk.variable} ${mono.variable}`;
  return (
    <html lang={locale} dir={dirOf(locale)} className={fonts}>
      <body className={rtl ? "font-rtl" : "font-latin"}>
        {children}
      </body>
    </html>
  );
}
