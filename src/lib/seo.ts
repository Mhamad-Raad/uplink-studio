import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { languages } from "@/i18n/languages";

/** The live address. Set NEXT_PUBLIC_SITE_URL in Cloudflare once the domain is bought. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://uplink-studio.pages.dev").replace(
  /\/$/,
  "",
);

const ogLocale: Record<Locale, string> = { ckb: "ckb_IQ", ar: "ar_IQ", en: "en_US" };

/** URL for a page in a language. `path` is "" for home or "/work/x". */
export const localeUrl = (locale: Locale, path = "") => `/${locale}${path}`;

/**
 * Title, description, canonical, hreflang (Sorani as "ku": Google accepts only two-letter codes),
 * x-default, and Open Graph / Twitter share data with the per-language share image.
 */
export function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const url = localeUrl(locale, path);
  const image = { url: `/og/${locale}.jpg`, width: 1200, height: 630, alt: title };
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(languages.map((l) => [l.hrefLang, localeUrl(l.locale, path)])),
        "x-default": path ? localeUrl("en", path) : "/",
      },
    },
    openGraph: {
      type: "website",
      siteName: "Uplink Studio",
      title,
      description,
      url,
      locale: ogLocale[locale],
      alternateLocale: Object.entries(ogLocale)
        .filter(([l]) => l !== locale)
        .map(([, v]) => v),
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
