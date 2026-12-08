// After `next build`: preload the one font file each language's hero needs, on that language's
// pages only (next/font would preload every font on every page). Fewer layout shifts on phones.
//   ckb, ar (and the root pages, which are Kurdish): Vazirmatn, Arabic-script subset
//   en: Space Grotesk, Latin subset
import { readFile, writeFile, readdir } from "node:fs/promises";
import { join, relative } from "node:path";

const OUT = "out";

async function* files(dir, ext) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* files(p, ext);
    else if (e.name.endsWith(ext)) yield p;
  }
}

// Find the font URLs in the built CSS by family and unicode range.
let css = "";
for await (const f of files(join(OUT, "_next/static"), ".css")) css += await readFile(f, "utf8");
const faces = [...css.matchAll(/@font-face\{([^}]*)\}/g)].map((m) => m[1]);
const urlOf = (family, range) => {
  const face = faces.find((f) => new RegExp(`font-family:['"]?${family}['"]?;`).test(f) && range.test(f));
  const url = face?.match(/url\(([^)]+)\)/)?.[1];
  if (!url) throw new Error(`preload-fonts: no ${family} face matching ${range}`);
  return `/_next/static/media/${url.split("/").pop()}`;
};
const fonts = {
  rtl: urlOf("Vazirmatn", /unicode-range:U\+6\?\?/),
  en: urlOf("Space Grotesk", /unicode-range:U\+\?\?,/),
};

let n = 0;
for await (const file of files(OUT, ".html")) {
  const rel = relative(OUT, file);
  const href = /^en(\.html|\/)/.test(rel) ? fonts.en : fonts.rtl;
  const html = await readFile(file, "utf8");
  if (html.includes(`rel="preload" href="${href}"`)) continue;
  const link = `<link rel="preload" href="${href}" as="font" type="font/woff2" crossorigin=""/>`;
  await writeFile(
    file,
    html.replace(/<meta charSet="utf-8"\/>/, (m) => m + link),
  );
  n++;
}
console.log(`preload-fonts: ${n} pages (rtl ${fonts.rtl.split("/").pop()}, en ${fonts.en.split("/").pop()})`);
