import { test, expect, type Page } from "@playwright/test";

// A fake Umami that records events (the real script only loads when a website ID is set).
async function fakeUmami(page: Page) {
  await page.addInitScript(() => {
    const w = window as unknown as { umami: unknown; __events: unknown[] };
    w.__events = [];
    w.umami = { track: (name: string, data?: unknown) => w.__events.push({ name, data }) };
  });
}
const events = (page: Page) => page.evaluate(() => (window as unknown as { __events: unknown[] }).__events);

test.describe("analytics events", () => {
  test("picker_select with the industry", async ({ page }) => {
    await fakeUmami(page);
    await page.goto("/en");
    await page.getByRole("tab").nth(1).click();
    expect(await events(page)).toContainEqual({ name: "picker_select", data: { industry: "restaurant" } });
  });

  test("case_study_view with the slug", async ({ page }) => {
    await fakeUmami(page);
    await page.goto("/ckb/work/water-factory");
    await expect
      .poll(() => events(page))
      .toContainEqual({ name: "case_study_view", data: { slug: "water-factory" } });
  });

  test("language links carry language_switch with the target", async ({ page }) => {
    await page.goto("/ckb");
    const ar = page.locator('a[hreflang="ar"]').first();
    await expect(ar).toHaveAttribute("data-umami-event", "language_switch");
    await expect(ar).toHaveAttribute("data-umami-event-to", "ar");
  });
});
