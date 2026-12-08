import { test, expect } from "@playwright/test";

const locales = [
  { locale: "ckb", dir: "rtl" },
  { locale: "ar", dir: "rtl" },
  { locale: "en", dir: "ltr" },
] as const;

for (const { locale, dir } of locales) {
  test(`${locale}: lang, dir, CSP, no errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.goto(`/${locale}`);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.locator("html")).toHaveAttribute("dir", dir);
    await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveCount(1);
    await expect(page.locator("h1")).toBeVisible();
    expect(await page.locator("body").innerText()).not.toMatch(/[٠-٩۰-۹]/);
    expect(errors).toEqual([]);
  });
}

test("language page links to all three languages", async ({ page }) => {
  await page.goto("/");
  for (const { locale } of locales) {
    await expect(page.locator(`a[href="/${locale}"]`)).toBeVisible();
  }
});
