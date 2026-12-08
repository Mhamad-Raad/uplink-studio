import { describe, expect, it } from "vitest";
import { cleanPhone, normalizePhone, toLatinDigits, waNumber } from "@/lib/phone";

describe("toLatinDigits", () => {
  it("converts Arabic-Indic and Persian digits", () => {
    expect(toLatinDigits("٠١٢٣٤٥٦٧٨٩")).toBe("0123456789");
    expect(toLatinDigits("۰۱۲۳۴۵۶۷۸۹")).toBe("0123456789");
    expect(toLatinDigits("07٥٠ abc")).toBe("0750 abc");
  });
});

describe("cleanPhone", () => {
  it("removes spaces, dashes, dots, brackets and bidi marks", () => {
    expect(cleanPhone(" 0750-123 45.67 ")).toBe("07501234567");
    expect(cleanPhone("(0750) 123 4567")).toBe("07501234567");
    expect(cleanPhone("‎+964 750 123 4567‏")).toBe("+9647501234567");
  });
});

describe("normalizePhone", () => {
  const ok = "+9647501234567";
  it.each([
    "07501234567",
    "0750 123 4567",
    "0750-123-4567",
    "٠٧٥٠١٢٣٤٥٦٧",
    "۰۷۵۰ ۱۲۳ ۴۵۶۷",
    "+964 750 123 4567",
    "+٩٦٤ ٧٥٠ ١٢٣ ٤٥٦٧",
    "00964 750 123 4567",
    "964 750 123 4567",
    "7501234567",
  ])("accepts %s", (input) => {
    expect(normalizePhone(input)).toBe(ok);
  });

  it("accepts foreign numbers with + or 00", () => {
    expect(normalizePhone("+44 20 7946 0958")).toBe("+442079460958");
    expect(normalizePhone("0049 30 123456")).toBe("+4930123456");
  });

  it.each(["", "abc", "0750123", "075012345678", "+964 1 234 5678", "12345678", "+0123456789"])(
    "rejects %s",
    (input) => {
      expect(normalizePhone(input)).toBeNull();
    },
  );
});

describe("waNumber", () => {
  it("strips the +", () => {
    expect(waNumber("+9647501234567")).toBe("9647501234567");
  });
});
