import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const headers = readFileSync("public/_headers", "utf8");

describe("security headers (public/_headers)", () => {
  for (const h of [
    "Strict-Transport-Security: max-age=31536000",
    "frame-ancestors 'none'",
    "X-Content-Type-Options: nosniff",
    "Referrer-Policy:",
    "Permissions-Policy:",
  ])
    it(`sets ${h.split(":")[0]}`, () => expect(headers).toContain(h));
});

describe("no secrets in the repo", () => {
  const skip = new Set([
    "node_modules",
    ".git",
    ".next",
    "out",
    "test-results",
    "playwright-report",
    ".lighthouseci",
  ]);
  const files: string[] = [];
  const walk = (d: string) => {
    for (const n of readdirSync(d)) {
      if (skip.has(n)) continue;
      const p = join(d, n);
      if (statSync(p).isDirectory()) walk(p);
      else if (/\.(ts|tsx|mjs|js|json|md|mdx|toml|yml|yaml|txt)$|^\.env/.test(n)) files.push(p);
    }
  };
  walk(".");
  it("has no real .env file committed", () =>
    expect(files.filter((f) => /^\.env(?!\.example)/.test(f))).toEqual([]));
  it("has no API keys or bot tokens in source", () => {
    const leaks = files.filter((f) =>
      /\bre_[A-Za-z0-9]{20,}|\b\d{8,10}:[A-Za-z0-9_-]{30,}|\b0x4AAAAAA[A-Za-z0-9_-]{15,}/.test(
        readFileSync(f, "utf8"),
      ),
    );
    expect(leaks).toEqual([]);
  });
});
