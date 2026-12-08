import { test, expect } from "@playwright/test";

const dot = ".anim-pulse";
const playState = (page: import("@playwright/test").Page) =>
  page
    .locator(dot)
    .first()
    .evaluate((el) => getComputedStyle(el).animationPlayState);

test.describe("motion", () => {
  test("pause button stops animations and is remembered", async ({ page }) => {
    await page.goto("/en");
    const btn = page.getByRole("button", { name: "Pause animations" });
    await expect(btn).toBeVisible();
    await expect(btn).toHaveAttribute("aria-pressed", "false");
    expect(await playState(page)).toBe("running");

    await btn.click();
    await expect(btn).toHaveAttribute("aria-pressed", "true");
    expect(await playState(page)).toBe("paused");

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-motion", "paused");
    await expect(page.getByRole("button", { name: "Pause animations" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(await playState(page)).toBe("paused");
  });

  test("pause button label is translated", async ({ page }) => {
    await page.goto("/ckb");
    await expect(page.getByRole("button", { name: "ڕاگرتنی جووڵەکان" })).toBeVisible();
  });

  test.describe("reduced motion", () => {
    test.use({ reducedMotion: "reduce" });
    test("nothing animates and the pause button is hidden", async ({ page }) => {
      await page.goto("/en");
      const name = await page
        .locator(dot)
        .first()
        .evaluate((el) => getComputedStyle(el).animationName);
      expect(name).toBe("none");
      await expect(page.getByRole("button", { name: "Pause animations" })).toBeHidden();
      await expect(page.locator("html")).toHaveAttribute("data-intro", "off");
    });
  });

  test("intro is off on repeat visits", async ({ page }) => {
    await page.goto("/en");
    await page.goto("/en");
    await expect(page.locator("html")).toHaveAttribute("data-intro", "off");
  });
});

test.describe("intro curtain", () => {
  test("desktop first visit: shown, then gone within 1.5 s", async ({ page, isMobile }) => {
    test.skip(!!isMobile, "desktop only");
    await page.goto("/en");
    const intro = page.locator(".intro");
    await expect(intro).toBeVisible();
    await expect(intro).toBeHidden({ timeout: 1500 });
    await expect(page.locator("h1")).toBeVisible();
  });

  test("a key press skips it", async ({ page, isMobile }) => {
    test.skip(!!isMobile, "desktop only");
    await page.goto("/en");
    await page.keyboard.press("Shift");
    await expect(page.locator(".intro")).toBeHidden({ timeout: 300 });
  });

  test("never on phones", async ({ page, isMobile }) => {
    test.skip(!isMobile, "phones only");
    await page.goto("/en");
    await expect(page.locator(".intro")).toBeHidden();
  });

  test("never on case-study pages", async ({ page }) => {
    await page.goto("/en/work/restaurant-order-system");
    await expect(page.locator(".intro")).toHaveCount(0);
  });
});
