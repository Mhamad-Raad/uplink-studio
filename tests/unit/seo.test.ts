import { describe, expect, it } from "vitest";
import { pageMetadata } from "../../src/lib/seo";
import sitemap from "../../src/app/sitemap";
import robots from "../../src/app/robots";

describe("SEO", () => {
  it("gives every page a canonical, hreflang (ku for Sorani), x-default and its language's share image", () => {
    const m = pageMetadata("ckb", "/work/x", "T", "D");
    expect(m.alternates?.canonical).toBe("/ckb/work/x");
    expect(m.alternates?.languages).toEqual({
      ku: "/ckb/work/x",
      ar: "/ar/work/x",
      en: "/en/work/x",
      "x-default": "/en/work/x",
    });
    expect(JSON.stringify(m.openGraph)).toContain("/og/ckb.jpg");
    expect(Object.keys(m.alternates?.languages ?? {})).not.toContain("ckb");
  });

  it("points x-default for the home page at the language picker", () => {
    expect(
      (pageMetadata("en", "", "T", "D").alternates?.languages as Record<string, string>)["x-default"],
    ).toBe("/");
  });

  it("lists every page in every language in the sitemap", () => {
    const urls = sitemap().map((e) => e.url);
    for (const l of ["ckb", "ar", "en"]) {
      expect(urls.some((u) => u.endsWith(`/${l}`))).toBe(true);
      expect(urls.some((u) => u.endsWith(`/${l}/privacy`))).toBe(true);
      expect(urls.some((u) => u.endsWith(`/${l}/work/restaurant-order-system`))).toBe(true);
    }
    expect(urls.every((u) => u.startsWith("https://"))).toBe(true);
  });

  it("keeps crawlers out of the API and points them to the sitemap", () => {
    const r = robots();
    expect(JSON.stringify(r.rules)).toContain("/api/");
    expect(r.sitemap).toMatch(/\/sitemap\.xml$/);
  });
});
