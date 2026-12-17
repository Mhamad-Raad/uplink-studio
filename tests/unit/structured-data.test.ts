import { describe, expect, it } from "vitest";
import { businessJsonLd, caseStudyJsonLd, jsonLd } from "../../src/lib/structured-data";
import { projects } from "../../src/content/projects";

describe("structured data", () => {
  it("describes the business with phone, cities and services in the page language", () => {
    const b = businessJsonLd("ar");
    expect(b["@type"]).toBe("ProfessionalService");
    expect(b.telephone).toMatch(/^\+964/);
    expect(b.areaServed.map((c) => c.name)).toEqual(["Sulaymaniyah", "Erbil", "Baghdad"]);
    expect(b.hasOfferCatalog.itemListElement.length).toBeGreaterThan(3);
    expect(b.inLanguage).toBe("ar");
  });

  it("links each case study to the business", () => {
    for (const p of projects) {
      const w = caseStudyJsonLd(p, "en");
      expect(w["@type"]).toBe("CreativeWork");
      expect(w.creator["@id"]).toBe(businessJsonLd("en")["@id"]);
      expect(w.url).toContain(`/en/work/${p.slug}`);
    }
  });

  it("cannot break out of the script tag", () => {
    expect(jsonLd({ x: "</script><script>alert(1)</script>" })).not.toContain("</script>");
  });
});
