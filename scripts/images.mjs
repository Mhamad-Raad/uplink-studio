// Makes responsive images for the site: every assets/work/<slug>/<name>.(png|jpg|jpeg)
// becomes public/img/work/<slug>/<name>-<width>.(avif|webp) at 480/960/1600 px (never upscaled),
// plus src/content/images.json with the size of each image (for width/height, so no layout shift).
// Outputs are committed; the script skips work that is already up to date. Each file must stay under 150 KB.
import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";

const SRC = "assets/work";
const OUT = "public/img/work";
const MANIFEST = "src/content/images.json";
const WIDTHS = [480, 960, 1600];
const LIMIT = 150 * 1024;

const newer = async (a, b) => {
  try {
    return (await stat(a)).mtimeMs > (await stat(b)).mtimeMs;
  } catch {
    return true;
  }
};

async function encode(input, width, format, file) {
  for (let quality = format === "avif" ? 55 : 78; quality >= 30; quality -= 8) {
    const img = sharp(input).resize({ width, withoutEnlargement: true });
    const buf = await (
      format === "avif" ? img.avif({ quality, effort: 5 }) : img.webp({ quality })
    ).toBuffer();
    if (buf.length <= LIMIT) return writeFile(file, buf);
  }
  throw new Error(`${file}: cannot get under 150 KB`);
}

const manifest = {};
let made = 0;
for (const slug of (await readdir(SRC, { withFileTypes: true }))
  .filter((d) => d.isDirectory())
  .map((d) => d.name)) {
  await mkdir(join(OUT, slug), { recursive: true });
  for (const fileName of (await readdir(join(SRC, slug))).filter((f) => /\.(png|jpe?g)$/i.test(f)).sort()) {
    const input = join(SRC, slug, fileName);
    const { name } = parse(fileName);
    const { width, height } = await sharp(input).metadata();
    const widths = WIDTHS.filter((w) => w < width).concat(width <= WIDTHS.at(-1) ? [width] : []);
    const sizes = [...new Set(widths.map((w) => Math.min(w, WIDTHS.at(-1))))];
    for (const w of sizes) {
      for (const format of ["avif", "webp"]) {
        const file = join(OUT, slug, `${name}-${w}.${format}`);
        if (await newer(input, file)) {
          await encode(input, w, format, file);
          made++;
        }
      }
    }
    manifest[`/img/work/${slug}/${name}`] = { width, height, widths: sizes };
  }
}
await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`images: ${Object.keys(manifest).length} images, ${made} files written`);
