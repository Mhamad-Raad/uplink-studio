import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

// Physical left/right in CSS breaks RTL. Use logical properties instead.
const PHYSICAL =
  /(?:^|[\s;{])(?:left|right|margin-(?:left|right)|padding-(?:left|right)|border-(?:left|right)(?:-[a-z]+)?|border-(?:top|bottom)-(?:left|right)-radius|scroll-(?:margin|padding)-(?:left|right))\s*:|(?:text-align|float|clear)\s*:\s*(?:left|right)\b/;

function* cssFiles(dir: string): Generator<string> {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* cssFiles(p);
    else if (e.name.endsWith(".css")) yield p;
  }
}

describe("CSS uses logical properties only", () => {
  for (const file of cssFiles("src")) {
    it(file, () => {
      const lines = readFileSync(file, "utf8").split("\n");
      const bad = lines
        .map((line, i) => ({ line: line.replace(/\/\*.*?\*\//g, ""), n: i + 1 }))
        .filter(({ line }) => !line.includes("rtl-ok") && PHYSICAL.test(line))
        .map(({ line, n }) => `${file}:${n}: ${line.trim()}`);
      expect(bad).toEqual([]);
    });
  }

  it("the check catches physical properties", () => {
    expect(PHYSICAL.test("  margin-left: 4px;")).toBe(true);
    expect(PHYSICAL.test("  left: 0;")).toBe(true);
    expect(PHYSICAL.test("  text-align: right;")).toBe(true);
    expect(PHYSICAL.test("  margin-inline-start: 4px;")).toBe(false);
    expect(PHYSICAL.test("  inset-inline-end: 0;")).toBe(false);
  });
});
