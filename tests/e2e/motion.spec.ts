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

test.describe("loops follow the reading direction", () => {
  for (const [locale, sign] of [
    ["ckb", 1],
    ["ar", 1],
    ["en", -1],
  ] as const) {
    test(`${locale}: first ticker row moves ${sign > 0 ? "right" : "left"}`, async ({ page }) => {
      await page.goto(`/${locale}`);
      const row = page.locator('.ticker[data-dir="forward"]');
      // A moving row is never "stable", so scroll with a plain script instead of Playwright's helper.
      await row.evaluate((el) => el.scrollIntoView({ block: "center" }));
      await page.waitForTimeout(1200);
      const x = await row.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41);
      expect(Math.sign(x)).toBe(sign);
    });
  }

  test("loops pause off screen", async ({ page }) => {
    await page.goto("/en");
    const tickers = page.locator("[data-loop]:has(.ticker)");
    await tickers.scrollIntoViewIfNeeded();
    await expect(tickers).not.toHaveAttribute("data-offscreen", "");
    await page.locator("#contact").scrollIntoViewIfNeeded();
    await expect(tickers).toHaveAttribute("data-offscreen", "");
  });
});

test.describe("kinetic line", () => {
  for (const locale of ["en", "ckb", "ar"]) {
    test(`${locale}: the whole phrase fits the screen`, async ({ page }) => {
      await page.goto(`/${locale}`);
      const line = page.locator(".kinetic");
      await line.scrollIntoViewIfNeeded();
      const vw = page.viewportSize()!.width;
      for (const box of await line
        .locator("> *:visible")
        .evaluateAll((els) =>
          els.map((e) => e.getBoundingClientRect()).map((r) => ({ l: r.left, r: r.right })),
        )) {
        expect(box.l).toBeGreaterThanOrEqual(0);
        expect(box.r).toBeLessThanOrEqual(vw);
      }
    });
  }
});

test.describe("interactive motion", () => {
  test("sections reveal as they scroll in, and are visible without JavaScript", async ({ page, browser }) => {
    await page.goto("/en");
    const facts = page.locator("li[data-reveal]").last();
    await expect(page.locator("html")).toHaveAttribute("data-reveal-ready", "");
    await expect(facts).not.toHaveAttribute("data-in", "");
    await facts.scrollIntoViewIfNeeded();
    await expect(facts).toHaveAttribute("data-in", "");
    await expect(facts).toHaveCSS("opacity", "1");

    const noJs = await browser.newContext({ javaScriptEnabled: false });
    const p2 = await noJs.newPage();
    await p2.goto("/en");
    await expect(p2.locator("#process h2")).toHaveCSS("opacity", "1");
    await expect(p2.locator("h1")).toBeVisible();
    await noJs.close();
  });

  test("picker animates only after a tab change", async ({ page }) => {
    await page.goto("/en");
    const panel = page.locator("#picker-panel");
    await expect(panel).not.toHaveAttribute("data-swapped", "");
    await page.getByRole("tab").nth(1).click();
    await expect(page.locator("#picker-panel")).toHaveAttribute("data-swapped", "");
  });

  test("live order card cycles on desktop and stops when paused", async ({ page, isMobile }) => {
    test.skip(!!isMobile, "desktop only");
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/en");
    const top = page.locator(".live-card .rounded-lg").first();
    const first = await top.textContent();
    await expect(top).not.toHaveText(first!, { timeout: 4000 });

    await page.getByRole("button", { name: "Pause animations" }).click();
    const paused = await top.textContent();
    await page.waitForTimeout(3000);
    await expect(top).toHaveText(paused!);
  });
});

test.describe("cube on touch screens", () => {
  test("turns with scroll and spins when dragged", async ({ page, isMobile }) => {
    test.skip(!isMobile, "touch only");
    await page.goto("/en");
    const cube = page.locator(".cube-tilt");
    const tilt = () => cube.evaluate((el) => el.style.getPropertyValue("--tilt"));
    await page.evaluate(() => scrollTo(0, 200));
    await expect.poll(tilt).toMatch(/rotateY\((?!0\.00)/);
    const before = await tilt();
    await cube.evaluate((el) => {
      const r = el.getBoundingClientRect();
      const y = r.top + r.height / 2;
      const ev = (type: string, x: number) =>
        new PointerEvent(type, { pointerId: 7, pointerType: "touch", clientX: x, clientY: y, bubbles: true });
      el.dispatchEvent(ev("pointerdown", r.left + 20));
      el.dispatchEvent(ev("pointermove", r.left + 160));
      el.dispatchEvent(ev("pointerup", r.left + 160));
    });
    await expect.poll(tilt).not.toBe(before);
  });

  test("stays still when motion is paused", async ({ page, isMobile }) => {
    test.skip(!isMobile, "touch only");
    await page.goto("/en");
    await page.evaluate(() => document.documentElement.setAttribute("data-motion", "paused"));
    await page.evaluate(() => scrollTo(0, 200));
    await page.waitForTimeout(400);
    expect(await page.locator(".cube-tilt").evaluate((el) => el.style.getPropertyValue("--tilt"))).toBe("");
  });
});
