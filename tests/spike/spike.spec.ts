import { test, expect } from "@playwright/test";

const BASE = "http://localhost:4173";

for (const [locale, dir] of [["ckb", "rtl"], ["ar", "rtl"], ["en", "ltr"]] as const) {
  test(`${locale}: lang/dir, CSP clean, hydrates, Turnstile`, async ({ page }) => {
    const violations: string[] = [];
    page.on("console", (m) => { if (/Content.Security.Policy|Refused to/i.test(m.text())) violations.push(m.text()); });
    page.on("pageerror", (e) => violations.push(String(e)));
    await page.goto(`${BASE}/${locale}`);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.locator("html")).toHaveAttribute("dir", dir);
    await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveCount(1);
    // hydration: the client picker reacts to clicks
    const before = await page.locator("#picker-value").textContent();
    await page.locator("#picker-toggle").click();
    await expect(page.locator("#picker-value")).not.toHaveText(before!);
    // Turnstile test key always passes
    await expect(page.locator("#ts-status")).toHaveText("turnstile: ok", { timeout: 20000 });
    await expect(page.locator('input[name="cf-turnstile-response"]')).not.toHaveValue("");
    // no digits other than 0-9 anywhere
    expect(await page.locator("main").innerText()).not.toMatch(/[٠-٩۰-۹]/);
    expect(violations).toEqual([]);
    await page.screenshot({ path: `test-results/spike-${locale}.png`, fullPage: true });
  });
}

test("ckb: every Sorani letter renders in Vazirmatn", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "CDP font check is Chromium only");
  await page.goto(`${BASE}/ckb`);
  await page.evaluate(() => document.fonts.ready);
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("DOM.enable"); await cdp.send("CSS.enable");
  const { root } = await cdp.send("DOM.getDocument");
  const { nodeId } = await cdp.send("DOM.querySelector", { nodeId: root.nodeId, selector: '[data-test="letters"]' });
  const { fonts } = await cdp.send("CSS.getPlatformFontsForNode", { nodeId });
  console.log("fonts used:", JSON.stringify(fonts));
  const nonVazir = fonts.filter((f) => !/vazirmatn/i.test(f.familyName));
  expect(nonVazir).toEqual([]);
});
