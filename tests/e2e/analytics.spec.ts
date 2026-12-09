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

test.describe("visit alert beacon", () => {
  test("sends one beacon per day for a real browser, and none with ?me", async ({ page }) => {
    await page.addInitScript(() => Object.defineProperty(navigator, "webdriver", { get: () => false }));
    const bodies: string[] = [];
    await page.route("**/api/visit", (r) => {
      bodies.push(r.request().postData() ?? "");
      return r.fulfill({ status: 204 });
    });
    await page.goto("/en?utm_source=qr-card");
    await expect.poll(() => bodies.length, { timeout: 5000 }).toBe(1);
    expect(JSON.parse(bodies[0])).toMatchObject({ path: "/en", source: "qr-card" });
    await page.goto("/ckb");
    await page.waitForTimeout(2500);
    expect(bodies).toHaveLength(1);
    await page.evaluate(() => localStorage.removeItem("uplink-visit"));
    await page.goto("/en?me");
    await page.waitForTimeout(2500);
    expect(bodies).toHaveLength(1);
  });

  test("automated browsers send nothing", async ({ page }) => {
    let hits = 0;
    await page.route("**/api/visit", (r) => (hits++, r.fulfill({ status: 204 })));
    await page.goto("/en");
    await page.waitForTimeout(2500);
    expect(hits).toBe(0);
  });
});
