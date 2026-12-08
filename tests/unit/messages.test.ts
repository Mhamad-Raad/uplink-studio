import { describe, expect, it } from "vitest";
import ckb from "../../messages/ckb.json";
import ar from "../../messages/ar.json";
import en from "../../messages/en.json";

const keys = (o: object, prefix = ""): string[] =>
  Object.entries(o).flatMap(([k, v]) =>
    v && typeof v === "object" ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`],
  );

describe("messages", () => {
  const base = keys(ckb).sort();
  for (const [name, messages] of Object.entries({ ar, en })) {
    it(`${name} has exactly the same keys as ckb`, () => {
      expect(keys(messages).sort()).toEqual(base);
    });
  }
  it("no empty strings", () => {
    for (const m of [ckb, ar, en]) {
      const flat = JSON.stringify(m);
      expect(flat).not.toMatch(/:\s*""/);
    }
  });
});

describe("Kurdish messages", () => {
  it("use Kurdish letters, not Arabic look-alikes (ك ي ة ى)", () => {
    const text = JSON.stringify(ckb).replace(/\[PLACEHOLDER:[^\]]*\]/g, "");
    expect(text.match(/\S*[كيةى]\S*/g) ?? []).toEqual([]);
  });
  it("no Arabic-Indic or Persian digits in any language", () => {
    expect(JSON.stringify({ ckb, ar, en })).not.toMatch(/[٠-٩۰-۹]/);
  });
});
