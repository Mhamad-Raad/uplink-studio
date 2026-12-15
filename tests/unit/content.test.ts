import { describe, expect, it } from "vitest";
import { z } from "zod";
import {
  Fact,
  Industry,
  IndustryId,
  Order,
  Project,
  Service,
  Site,
  Step,
  ToolGroup,
  MoreProject,
  FaqItem,
  Quote,
} from "@/lib/schemas";
import { site } from "@/content/site";
import { industries } from "@/content/industries";
import { projects } from "@/content/projects";
import { steps } from "@/content/steps";
import { services } from "@/content/services";
import { facts } from "@/content/facts";
import { orders } from "@/content/orders";
import { toolGroups } from "@/content/tools";
import { moreWork } from "@/content/more-work";
import { faq } from "@/content/faq";
import { quotes } from "@/content/quotes";
import { brandIcons } from "@/content/brand-icons";

describe("content", () => {
  it("site", () => void Site.parse(site));
  it("industries", () => void z.array(Industry).parse(industries));
  it("projects", () => void z.array(Project).parse(projects));
  it("steps", () => void z.array(Step).parse(steps));
  it("services", () => void z.array(Service).parse(services));
  it("facts", () => void z.array(Fact).parse(facts));
  it("orders", () => void z.array(Order).parse(orders));
  it("tools", () => void z.array(ToolGroup).parse(toolGroups));
  it("more work", () => void z.array(MoreProject).parse(moreWork));
  it("faq", () => void z.array(FaqItem).min(1).parse(faq));
  it("quotes", () => void z.array(Quote).max(5).parse(quotes));

  it("every tool has a brand icon", () => {
    for (const g of toolGroups) for (const t of g.tools) expect(Object.keys(brandIcons)).toContain(t.icon);
  });

  it("every industry appears once, in order", () => {
    expect(industries.map((i) => i.id)).toEqual(IndustryId.options);
  });

  it("project slugs are unique and proof links point to real projects", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const i of industries) if (i.proofProject) expect(slugs).toContain(i.proofProject);
  });

  it("no Arabic-Indic or Persian digits in content (always 0–9)", () => {
    const all = JSON.stringify({
      site,
      industries,
      projects,
      steps,
      services,
      facts,
      orders,
      toolGroups,
      moreWork,
    });
    expect(all).not.toMatch(/[٠-٩۰-۹]/);
  });

  it("Kurdish text uses Kurdish letters, not Arabic look-alikes (ك ي ة)", () => {
    const ckb: string[] = [];
    const walk = (v: unknown) => {
      if (v && typeof v === "object") {
        for (const [k, x] of Object.entries(v)) {
          if (k === "ckb" && typeof x === "string") ckb.push(x);
          else walk(x);
        }
      }
    };
    walk({ site, industries, projects, steps, services, facts, orders, toolGroups, moreWork, faq, quotes });
    const bad = ckb.filter((s) => /[كيةى]/.test(s.replace(/\[PLACEHOLDER:[^\]]*\]/g, "")));
    expect(bad).toEqual([]);
  });
});
