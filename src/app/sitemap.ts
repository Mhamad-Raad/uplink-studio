import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { languages } from "@/i18n/languages";
import { projects } from "@/content/projects";
import { SITE_URL, localeUrl } from "@/lib/seo";

export const dynamic = "force-static";

/** Every page in every language, each listing its translations (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/privacy", ...projects.map((p) => `/work/${p.slug}`), "/work/more"];
  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: SITE_URL + localeUrl(locale, path),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path === "/privacy" ? 0.2 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          languages.map((l) => [l.hrefLang, SITE_URL + localeUrl(l.locale, path)]),
        ),
      },
    })),
  );
}
