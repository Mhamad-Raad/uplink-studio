import { describe, expect, it } from "vitest";
import { switchPath } from "@/i18n/languages";

describe("switchPath", () => {
  it("keeps the current page", () => {
    expect(switchPath("/ckb", "ar")).toBe("/ar");
    expect(switchPath("/ckb/", "en")).toBe("/en");
    expect(switchPath("/ar/work/jiyan-water-factory", "ckb")).toBe("/ckb/work/jiyan-water-factory");
    expect(switchPath("/en/privacy", "ar")).toBe("/ar/privacy");
  });
  it("does not touch look-alike prefixes", () => {
    expect(switchPath("/ckbx", "ar")).toBe("/ar/ckbx");
  });
});
