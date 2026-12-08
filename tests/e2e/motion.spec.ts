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
