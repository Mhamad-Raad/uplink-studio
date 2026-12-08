import { test, expect } from "@playwright/test";

for (const [locale, title] of [
  ["ckb", "ئەم پەڕەیە نییە"],
  ["ar", "هذه الصفحة غير موجودة"],
  ["en", "This page doesn't exist"],
] as const) {
  test(`${locale}: unknown page shows the ${locale} 404`, async ({ page }) => {
    const res = await page.goto(`/${locale}/no-such-page`);
    expect(res?.status()).toBe(404);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    await expect(
      page.locator('a[data-umami-event="whatsapp_click"][data-umami-event-source="not-found"]'),
    ).toBeVisible();
  });
}

test("unknown root page shows the Kurdish 404", async ({ page }) => {
  const res = await page.goto("/no-such-page");
  expect(res?.status()).toBe(404);
  await expect(page.locator("html")).toHaveAttribute("lang", "ckb");
});
