// Fails if any "[PLACEHOLDER" text is left in the site's code, content or translations.
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const ROOTS = ["src", "messages"];
const SKIP = new Set(["src/content/README.md"]);
const hits = [];

async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) await walk(p);
    else if (!SKIP.has(p) && /\.(tsx?|mdx?|json|css)$/.test(e.name)) {
      (await readFile(p, "utf8")).split("\n").forEach((line, i) => {
        if (line.includes("[PLACEHOLDER")) hits.push(`${p}:${i + 1}: ${line.trim().slice(0, 120)}`);
      });
    }
  }
}
for (const r of ROOTS) await walk(r);
if (hits.length) {
  console.error(`${hits.length} placeholder(s) left:\n${hits.join("\n")}`);
  process.exit(1);
}
console.log("placeholders: none");
