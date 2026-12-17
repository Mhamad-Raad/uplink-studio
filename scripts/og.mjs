// Makes the share images (WhatsApp, Facebook, X previews): public/og/<locale>.jpg, 1200×630, under 150 KB.
// Run by hand after `pnpm build` when the copy changes: `pnpm og`. Uses the built site's own fonts.
import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const PORT = 4174;
const server = spawn("node", ["scripts/serve.mjs"], {
  env: { ...process.env, PORT: String(PORT) },
  stdio: "ignore",
});
await new Promise((r) => setTimeout(r, 1500));

const tagline = {
  ckb: "سلێمانی · هەولێر · بەغدا",
  ar: "السليمانية · أربيل · بغداد",
  en: "Slemani · Erbil · Baghdad",
};
const browser = await chromium.launch();
try {
  for (const locale of ["ckb", "ar", "en"]) {
    const meta = JSON.parse(await readFile(`messages/${locale}.json`, "utf8")).Meta;
    const headline = meta.title.split("·").slice(1).join("·").trim();
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
    await page.goto(`http://localhost:${PORT}/${locale}`);
    await page.evaluate(
      ({ headline, place }) => {
        document.documentElement.setAttribute("data-intro", "off");
        const cells = [
          "#6d28d9",
          "#6d28d9",
          "#f2f0ea",
          "#6d28d9",
          "#3b1a8f",
          "#6d28d9",
          "#f2f0ea",
          "#6d28d9",
          "#6d28d9",
        ];
        document.body.innerHTML = `
          <div style="position:fixed;inset:0;background:radial-gradient(900px 500px at 85% 20%,rgba(109,40,217,.45),transparent 60%),#0b0a10;display:flex;flex-direction:column;justify-content:space-between;padding:72px 80px;color:#f2f0ea">
            <div style="display:flex;align-items:center;gap:24px" dir="ltr">
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:96px;height:96px">${cells.map((c) => `<span style="background:${c}"></span>`).join("")}</div>
              <div style="font-family:var(--font-grotesk);font-size:56px;font-weight:700;letter-spacing:-.03em">Uplink <span style="color:#a78bfa">Studio</span></div>
            </div>
            <div style="font-size:64px;font-weight:700;line-height:1.25;max-width:1000px">${headline}</div>
            <div style="font-family:var(--font-label);font-size:28px;color:#a9abb3">${place}</div>
          </div>`;
      },
      { headline, place: tagline[locale] },
    );
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    const png = await page.screenshot();
    await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toFile(`public/og/${locale}.jpg`);
    console.log(`og: public/og/${locale}.jpg`);
  }
} finally {
  await browser.close();
  server.kill();
}
