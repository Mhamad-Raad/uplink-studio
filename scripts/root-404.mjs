// Next.js writes a bare root 404.html (no lang/dir). Replace it with the Kurdish one (the default
// language). /ar/… and /en/… misses still get their own 404.html from Cloudflare Pages.
import { copyFile } from "node:fs/promises";

await copyFile("out/ckb/404.html", "out/404.html");
console.log("root-404: out/404.html ← out/ckb/404.html");
