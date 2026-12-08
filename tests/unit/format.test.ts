import { describe, expect, it } from "vitest";
import { formatDate, formatNumber, intlLocale } from "@/lib/format";

const nonLatinDigits = /[٠-٩۰-۹]/;

describe("format", () => {
  it("adds -u-nu-latn", () => {
    expect(intlLocale("ckb")).toBe("ckb-u-nu-latn");
  });

  for (const locale of ["ckb", "ar", "en"] as const) {
    it(`${locale}: numbers and dates use 0–9`, () => {
      expect(formatNumber(locale, 1234567)).toBe("1,234,567");
      const date = formatDate(locale, new Date(Date.UTC(2026, 11, 8, 9)));
      expect(date).toContain("2026");
      expect(date).not.toMatch(nonLatinDigits);
    });
  }
});
