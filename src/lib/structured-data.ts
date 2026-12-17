import type { Locale } from "@/i18n/routing";
import type { Project } from "@/lib/schemas";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { pick } from "@/lib/l10n";
import { SITE_URL, localeUrl } from "@/lib/seo";

const BUSINESS_ID = `${SITE_URL}/#business`;
const inLanguage: Record<Locale, string> = { ckb: "ckb", ar: "ar", en: "en" };

/** schema.org ProfessionalService for the home page: who we are, where, how to reach us, what we do. */
export function businessJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": BUSINESS_ID,
    name: site.name,
    url: SITE_URL + localeUrl(locale),
    image: `${SITE_URL}/og/${locale}.jpg`,
    telephone: site.phone,
    email: site.email,
    address: { "@type": "PostalAddress", addressLocality: "Sulaymaniyah", addressCountry: "IQ" },
    areaServed: ["Sulaymaniyah", "Erbil", "Baghdad"].map((name) => ({ "@type": "City", name })),
    availableLanguage: ["ckb", "ar", "en"],
    inLanguage: inLanguage[locale],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: site.name,
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: pick(s.title, locale), description: pick(s.text, locale) },
      })),
    },
  };
}

/** schema.org CreativeWork for a case study, made by the business above. */
export function caseStudyJsonLd(p: Project, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: pick(p.client, locale),
    description: pick(p.summary, locale),
    url: SITE_URL + localeUrl(locale, `/work/${p.slug}`),
    inLanguage: inLanguage[locale],
    creator: { "@type": "ProfessionalService", "@id": BUSINESS_ID, name: site.name },
    ...(p.images[0] ? { image: SITE_URL + p.images[0].src + "-1600.webp" } : {}),
  };
}

/** Safe to drop into a <script type="application/ld+json">: no "</script>" can break out. */
export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
