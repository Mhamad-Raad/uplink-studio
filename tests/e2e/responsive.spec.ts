import { test, expect } from "@playwright/test";

// No horizontal scrolling at the four design widths, in every language, on every page type.
const widths = [390, 768, 1024, 1440];
const paths = ["", "/work/restaurant-order-system", "/privacy", "/404"];

test.describe("responsive", () => {
  test.skip(
    ({ browserName, isMobile }) => browserName !== "chromium" || !!isMobile,
    "one engine is enough here",
  );

  for (const locale of ["ckb", "ar", "en"]) {
    test(`${locale}: no horizontal overflow at 390/768/1024/1440`, async ({ page }) => {
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        for (const path of paths) {
          await page.goto(`/${locale}${path}`);
          await page.evaluate(() => document.fonts.ready);
          const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth - window.innerWidth,
          );
          expect(overflow, `${locale}${path} at ${width}px`).toBeLessThanOrEqual(0);
        }
      }
    });
  }

  test("navbar: full links from 1080px, menu button below", async ({ page }) => {
    for (const [width, desktop] of [
      [1079, false],
      [1080, true],
    ] as const) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/ckb");
      await expect(page.locator('button[aria-controls="mobile-menu"]')).toBeVisible({ visible: !desktop });
      await expect(page.locator("header nav")).toBeVisible({ visible: desktop });
    }
  });
});
