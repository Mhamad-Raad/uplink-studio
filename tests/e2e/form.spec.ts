import { test, expect, type Page } from "@playwright/test";

// Turnstile stub: renders nothing and hands back a token at once (no network in tests).
async function stubTurnstile(page: Page) {
  await page.route("https://challenges.cloudflare.com/**", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: `window.turnstile={render:function(el,o){setTimeout(function(){o.callback("test-token")},10);return "w"},reset:function(){}}`,
    }),
  );
}

async function fill(page: Page, phone = "٠٧٥٠ ١٢٣ ٤٥٦٧") {
  const form = page.locator("form[aria-labelledby=form-title]");
  await form.scrollIntoViewIfNeeded();
  await form.locator("[name=name]").fill("Karwan");
  await form.locator("[name=phone]").fill(phone);
  await form.locator("label:has(input[name=business][value=factory])").click();
  await form.locator("[name=need]").fill("We need a stock system.");
  return form;
}

test.describe("contact form", () => {
  test("sends the lead with locale and token, then thanks the visitor", async ({ page }) => {
    await stubTurnstile(page);
    let body: Record<string, string> = {};
    await page.route("**/api/contact", async (route) => {
      body = route.request().postDataJSON();
      await route.fulfill({ json: { ok: true } });
    });
    await page.goto("/ckb");
    const form = await fill(page);
    await form.getByRole("button", { name: "ناردن" }).click();
    await expect(page.getByRole("status")).toContainText("نامەکەت گەیشت");
    expect(body).toMatchObject({
      name: "Karwan",
      business: "factory",
      locale: "ckb",
      token: "test-token",
      website: "",
    });
  });

  test("on failure, offers WhatsApp with the visitor's text filled in", async ({ page }) => {
    await stubTurnstile(page);
    await page.route("**/api/contact", (route) => route.fulfill({ status: 502, json: { ok: false } }));
    await page.goto("/en");
    const form = await fill(page);
    await form.getByRole("button", { name: "Send" }).click();
    const alert = form.getByRole("alert");
    await expect(alert).toContainText("didn't go through");
    const href = await alert.getByRole("link").getAttribute("href");
    expect(href).toMatch(/^https:\/\/wa\.me\/964\d{10}\?text=/);
    expect(decodeURIComponent(href!.split("text=")[1])).toBe("Hi, I'm Karwan. We need a stock system.");
  });

  test("picking another city opens a box to type it", async ({ page }) => {
    await stubTurnstile(page);
    let body: Record<string, string> = {};
    await page.route("**/api/contact", async (route) => {
      body = route.request().postDataJSON();
      await route.fulfill({ json: { ok: true } });
    });
    await page.goto("/ckb");
    const form = await fill(page);
    await expect(form.locator("[name=cityOther]")).toHaveCount(0);
    await form.locator("label:has(input[name=city][value=other])").click();
    await form.locator("[name=cityOther]").fill("دهۆک");
    await form.locator("[name=email]").fill("karwan@example.com");
    await form.getByRole("button", { name: "ناردن" }).click();
    await expect(page.getByRole("status")).toBeVisible();
    expect(body).toMatchObject({ city: "other", cityOther: "دهۆک", email: "karwan@example.com" });
  });

  test("a wrong phone number is caught before sending", async ({ page }) => {
    await stubTurnstile(page);
    let posted = false;
    await page.route("**/api/contact", (route) => ((posted = true), route.fulfill({ json: { ok: true } })));
    await page.goto("/en");
    const form = await fill(page, "123");
    await form.getByRole("button", { name: "Send" }).click();
    const valid = await form.locator("[name=phone]").evaluate((el: HTMLInputElement) => el.validity.valid);
    expect(valid).toBe(false);
    expect(posted).toBe(false);
  });
});
