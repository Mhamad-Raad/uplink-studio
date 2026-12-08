// First-load JS per page: every <script src> in the page's HTML except noModule polyfills.
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = "out";
const LIMIT = "150 KB";

function* html(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory() && e.name !== "_next") yield* html(p);
    else if (e.name.endsWith(".html")) yield p;
  }
}

export default [...html(OUT)]
  .filter((p) => !/(^|\/)_not-found\.html$/.test(p))
  .map((page) => {
    const tags = readFileSync(page, "utf8").match(/<script[^>]*\ssrc="[^"]+"[^>]*>/g) ?? [];
    const files = tags
      .filter((t) => !/\bnoModule\b/i.test(t))
      .map((t) => t.match(/src="([^"]+)"/)[1])
      .filter((s) => s.startsWith("/_next/"))
      .map((s) => join(OUT, s));
    return { name: relative(OUT, page), path: [...new Set(files)], limit: LIMIT, gzip: true };
  });
