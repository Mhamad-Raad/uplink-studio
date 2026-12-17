import { test, expect } from "@playwright/test";

// Safari moves focus to links only with Option+Tab.
const tabKey = (browserName: string) => (browserName === "webkit" ? "Alt+Tab" : "Tab");

test.describe("language page", () => {
  test("sends a new visitor to English and keeps UTM tags", async ({ page }) => {
    await page.goto("/?utm_source=instagram");
    await expect(page).toHaveURL(/\/en\?utm_source=instagram$/);
  });

  test("sends Arabic browsers to English too", async ({ browser }) => {
    const ctx = await browser.newContext({ locale: "ar-IQ" });
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/en$/);
    await ctx.close();
  });

  test("remembers a manual choice", async ({ page }) => {
    await page.goto("/en");
    await page.evaluate(() => localStorage.setItem("uplink-lang", "ckb"));
    await page.goto("/");
    await expect(page).toHaveURL(/\/ckb$/);
  });

  test("shows links when JavaScript is off", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto("/");
    for (const l of ["ckb", "ar", "en"]) await expect(page.locator(`a[href="/${l}"]`)).toBeVisible();
    await ctx.close();
  });
});

test.describe("navbar", () => {
  test("skip link is the first focus stop and jumps to main", async ({ page, browserName }) => {
    await page.goto("/ckb");
    await page.keyboard.press(tabKey(browserName));
    const skip = page.locator('a[href="#main"]');
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
  });

  test("language switch keeps the page and remembers the choice", async ({ page, isMobile }) => {
    await page.goto("/ckb");
    if (isMobile) await page.getByRole("button", { name: "کردنەوەی لیست" }).click();
    else {
      const btn = page.locator("button[aria-controls=lang-list]");
      await btn.click();
      await expect(btn).toHaveAttribute("aria-expanded", "true");
    }
    await page.locator('a[hreflang="ar"]:visible').click();
    await expect(page).toHaveURL(/\/ar$/);
    expect(await page.evaluate(() => localStorage.getItem("uplink-lang"))).toBe("ar");
  });

  test("language dropdown closes on Escape and outside click", async ({ page, isMobile }) => {
    test.skip(isMobile, "dropdown is for desktop");
    await page.goto("/en");
    const btn = page.locator("button[aria-controls=lang-list]");
    const list = page.locator("#lang-list");
    await btn.click();
    await expect(list).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(list).toBeHidden();
    await expect(btn).toBeFocused();
    await btn.click();
    await page.mouse.click(10, 500);
    await expect(list).toBeHidden();
  });

  test("mobile menu: opens, traps focus, closes on Escape", async ({ page, isMobile, browserName }) => {
    test.skip(!isMobile, "menu is for phones");
    await page.goto("/en");
    const burger = page.getByRole("button", { name: "Open menu" });
    await burger.click();
    await expect(page.locator("#mobile-menu")).toBeVisible();
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    for (let i = 0; i < 15; i++) await page.keyboard.press(tabKey(browserName));
    expect(await page.evaluate(() => !!document.activeElement?.closest("header"))).toBe(true);
    await page.keyboard.press("Escape");
    await expect(page.locator("#mobile-menu")).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  });

  test("desktop shows the four section links", async ({ page, isMobile }) => {
    test.skip(!!isMobile, "desktop only");
    await page.goto("/en");
    const nav = page.getByRole("navigation", { name: "Main" });
    await expect(nav.getByRole("link")).toHaveCount(4);
  });

  test("section links scroll smoothly and land on the section", async ({ page, isMobile }) => {
    await page.goto("/ckb");
    if (isMobile) await page.getByRole("button", { name: "کردنەوەی لیست" }).click();
    await page.evaluate(() => {
      const w = window as unknown as { ys: number[]; ms: number[] };
      w.ys = [];
      w.ms = [];
      addEventListener("scroll", () => {
        w.ys.push(Math.round(scrollY));
        w.ms.push(performance.now());
      });
    });
    await page.locator('header a[href="/ckb#process"]:visible').click();
    // The address changes only once the glide has arrived.
    await expect(page).toHaveURL(/#process$/, { timeout: 8000 });
    const top = await page.locator("#process").evaluate((el) => Math.round(el.getBoundingClientRect().top));
    expect(Math.abs(top - 110)).toBeLessThanOrEqual(2);
    const { ys, ms } = await page.evaluate(() => {
      const w = window as unknown as { ys: number[]; ms: number[] };
      return { ys: w.ys, ms: w.ms };
    });
    expect(new Set(ys).size).toBeGreaterThan(2);
    expect(ms[ms.length - 1] - ms[0]).toBeGreaterThan(250);
  });

  test("the visitor can interrupt the glide", async ({ page, isMobile }) => {
    test.skip(!!isMobile, "mouse wheel");
    await page.goto("/en");
    // Interrupt from inside the page, as soon as the glide is moving, so slow machines can't miss it.
    await page.evaluate(
      () =>
        new Promise<void>((done) => {
          const onScroll = () => {
            if (scrollY < 50) return;
            removeEventListener("scroll", onScroll);
            dispatchEvent(new WheelEvent("wheel"));
            done();
          };
          addEventListener("scroll", onScroll);
          document.querySelector<HTMLAnchorElement>('header a[href="/en#services"]')!.click();
        }),
    );
    await page.waitForTimeout(1500);
    const top = await page.locator("#services").evaluate((el) => el.getBoundingClientRect().top);
    expect(top).toBeGreaterThan(500);
  });

  test("with reduced motion, section links go straight there", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/en");
    const behavior = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
    expect(behavior).toBe("auto");
  });

  test("WhatsApp and call links point at the right places", async ({ page }) => {
    await page.goto("/ckb");
    const wa = page.locator('a[data-umami-event="whatsapp_click"]').first();
    await expect(wa).toHaveAttribute("href", /^https:\/\/wa\.me\/964\d+\?text=/);
  });
});

test.describe("footer", () => {
  test("links to every section, the projects and contact", async ({ page }) => {
    await page.goto("/en/privacy");
    const footer = page.locator("footer");
    for (const id of ["solutions", "process", "work", "services", "faq", "contact"])
      await expect(footer.locator(`a[href="/en#${id}"]`)).toBeVisible();
    await expect(footer.locator('a[href^="/en/work/"]')).toHaveCount(5);
    await footer.locator('a[href="/en#faq"]').click();
    await expect(page).toHaveURL(/\/en#faq$/);
    await expect(page.locator("#faq")).toBeInViewport();
  });

  test("floating WhatsApp button does not cover the last links", async ({ page, isMobile }) => {
    test.skip(!isMobile, "phones only");
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const path of ["/ckb/privacy", "/en/privacy"]) {
      await page.goto(path);
      await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
      await page.waitForTimeout(300);
      const float = (await page.locator('a[data-umami-event-source="float"]').boundingBox())!;
      const top = (await page.locator('footer a[href="#top"]').boundingBox())!;
      expect(top.y + top.height, path).toBeLessThanOrEqual(float.y);
    }
  });
});
