import { test, expect } from "@playwright/test";

const text = (href: string | null) => decodeURIComponent(href!.split("text=")[1]);

test.describe("WhatsApp and call buttons", () => {
  test("each source sends its own pre-written message, in the page language", async ({ page }) => {
    await page.goto("/en");
    const hero = page.locator('a[data-umami-event-source="hero"]');
    const contact = page.locator('a[data-umami-event-source="contact"][data-umami-event="whatsapp_click"]');
    expect(text(await hero.getAttribute("href"))).toContain("saw your website");
    expect(text(await contact.getAttribute("href"))).toContain("talk about my business");
    await page.goto("/ar");
    expect(text(await page.locator('a[data-umami-event-source="hero"]').getAttribute("href"))).toContain(
      "اطّلعت على موقعكم",
    );
  });

  test("every WhatsApp link goes to the business number, every call link to the phone", async ({ page }) => {
    for (const path of ["/ckb", "/ar/work/water-factory", "/en/404"]) {
      await page.goto(path);
      for (const href of await page
        .locator('a[data-umami-event="whatsapp_click"]')
        .evaluateAll((as) => as.map((a) => a.getAttribute("href"))))
        expect(href, path).toMatch(/^https:\/\/wa\.me\/9647701844913\?text=./);
      for (const href of await page
        .locator('a[data-umami-event="call_click"]')
        .evaluateAll((as) => as.map((a) => a.getAttribute("href"))))
        expect(href, path).toBe("tel:+9647701844913");
    }
  });

  test("mobile menu has WhatsApp and call", async ({ page, isMobile }) => {
    test.skip(!isMobile, "menu is for phones");
    await page.goto("/en");
    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.locator("#mobile-menu");
    await expect(
      menu.locator('a[data-umami-event-source="menu"][data-umami-event="whatsapp_click"]'),
    ).toBeVisible();
    await expect(
      menu.locator('a[data-umami-event-source="menu"][data-umami-event="call_click"]'),
    ).toBeVisible();
  });

  test("floating button: phones only, after the hero, not over the contact section", async ({
    page,
    isMobile,
  }) => {
    const float = page.locator('a[data-umami-event-source="float"]');
    await page.goto("/en");
    if (!isMobile) {
      await page.evaluate(() => scrollTo(0, 2000));
      await expect(float).toBeHidden();
      return;
    }
    await expect(float).toBeHidden();
    await page.locator("#solutions").scrollIntoViewIfNeeded();
    await expect(float).toBeVisible();
    await page.locator("#contact h2").scrollIntoViewIfNeeded();
    await expect(float).toBeHidden();
    await page.goto("/en/work/water-factory");
    await expect(float).toBeVisible();
  });
});
