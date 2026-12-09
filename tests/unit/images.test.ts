import { describe, expect, it } from "vitest";
import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import images from "@/content/images.json";
import { projects } from "@/content/projects";

const LIMIT = 150 * 1024;

describe("images", () => {
  it("every generated file exists and is under 150 KB", () => {
    for (const [key, img] of Object.entries(images)) {
      for (const w of img.widths)
        for (const ext of ["avif", "webp"]) {
          const file = join("public", `${key}-${w}.${ext}`);
          expect(existsSync(file), file).toBe(true);
          expect(statSync(file).size, file).toBeLessThan(LIMIT);
        }
    }
  });

  it("every image in public/img is under 150 KB", () => {
    const walk = (d: string): string[] =>
      readdirSync(d, { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)],
      );
    for (const f of walk("public/img")) expect(statSync(f).size, f).toBeLessThan(LIMIT);
  });

  it("every project image is in the manifest, with alt text in all three languages", () => {
    for (const p of projects)
      for (const img of p.images) {
        expect(Object.keys(images), img.src).toContain(img.src);
        for (const l of ["ckb", "ar", "en"] as const)
          expect(img.alt[l].trim(), `${img.src} ${l}`).not.toBe("");
      }
  });
});
