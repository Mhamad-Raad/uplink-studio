import { test, expect } from "@playwright/test";

test("picker: click switches the panel and the WhatsApp source", async ({ page }) => {
  await page.goto("/en");
  const panel = page.getByRole("tabpanel");
  await expect(panel).toContainText("Stock, production and sales");
  await page.getByRole("tab", { name: "Clinic & pharmacy" }).click();
  await expect(page.getByRole("tab", { name: "Clinic & pharmacy" })).toHaveAttribute("aria-selected", "true");
  await expect(panel).toContainText("Appointments in notebooks");
  await expect(panel.locator('a[data-umami-event="whatsapp_click"]')).toHaveAttribute(
    "data-umami-event-source",
    "picker-clinic",
  );
});

test("picker: arrow keys follow reading direction", async ({ page, isMobile }) => {
  test.skip(!!isMobile, "keyboard test on desktop");
  for (const [locale, forward] of [
    ["en", "ArrowRight"],
    ["ckb", "ArrowLeft"],
  ] as const) {
    await page.goto(`/${locale}`);
    const tabs = page.getByRole("tab");
    await tabs.first().focus();
    await page.keyboard.press(forward);
    await expect(tabs.nth(1)).toBeFocused();
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("End");
    await expect(tabs.last()).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("Home");
    await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
  }
});

test("picker: first panel is in the HTML without JavaScript", async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto("/ckb");
  await expect(page.getByRole("tabpanel")).toContainText("مەخزەن");
  await ctx.close();
});
