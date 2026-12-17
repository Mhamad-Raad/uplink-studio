import { test, expect } from "@playwright/test";

const slugs = ["water-factory", "restaurant-order-system"];

for (const locale of ["ckb", "ar", "en"]) {
  test(`${locale}: every case study renders with WhatsApp and call buttons`, async ({ page }) => {
    for (const slug of slugs) {
      const res = await page.goto(`/${locale}/work/${slug}`);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toBeVisible();
      await expect(
        page.locator('a[data-umami-event-source="case-study"][data-umami-event="whatsapp_click"]'),
      ).toHaveCount(1);
      await expect(page.locator('a[data-umami-event-source="case-study"][href^="tel:+964"]')).toHaveCount(1);
    }
  });

  test(`${locale}: privacy page`, async ({ page }) => {
    await page.goto(`/${locale}/privacy`);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("main p").first()).toBeVisible();
  });
}

test("work cards link to their case study", async ({ page }) => {
  // No smooth scrolling here, so the card is not moving when it is clicked.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  await page.locator('main a[href="/en/work/restaurant-order-system"]').click();
  await expect(page).toHaveURL(/\/en\/work\/restaurant-order-system$/);
  await expect(page.locator("main")).toContainText("How it works");
});

test("language switch on a case study keeps the page", async ({ page, isMobile }) => {
  await page.goto("/en/work/restaurant-order-system");
  if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
  else await page.locator("button[aria-controls=lang-list]").click();
  await page.locator('a[hreflang="ku"]:visible').click();
  await expect(page).toHaveURL(/\/ckb\/work\/restaurant-order-system$/);
});
