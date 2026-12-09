import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { handleVisit, visitText, type Env } from "../../src/server/visit";

const env: Env = { TELEGRAM_BOT_TOKEN: "bot", TELEGRAM_CHAT_ID: "42", ALLOWED_HOSTS: "uplink.krd" };
const good = {
  path: "/en/work/restaurant-order-system",
  ref: "l.instagram.com",
  source: "",
  device: "phone",
};
const ua = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148";

const post = (body: unknown, host = "uplink.krd", agent = ua) =>
  new Request(`https://${host}/api/visit`, {
    method: "POST",
    headers: { origin: `https://${host}`, "user-agent": agent },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

let sent: string[];
beforeEach(() => {
  sent = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (_url: string, init?: RequestInit) => {
      sent.push(JSON.parse(String(init?.body)).text);
      return new Response("{}", { status: 200 });
    }),
  );
});
afterEach(() => vi.unstubAllGlobals());

describe("visit alert", () => {
  it("sends one Telegram message with place, device, source and page", async () => {
    const res = await handleVisit(post(good), env, { city: "Sulaymaniyah", country: "IQ" });
    expect(res.status).toBe(204);
    expect(sent).toHaveLength(1);
    expect(sent[0]).toContain("Sulaymaniyah, IQ");
    expect(sent[0]).toContain("phone");
    expect(sent[0]).toContain("l.instagram.com");
    expect(sent[0]).toContain("/en/work/restaurant-order-system");
  });

  it("prefers the UTM source over the referrer", () => {
    expect(visitText({ ...good, device: "phone", source: "qr-card" }, {})).toContain("Came from: qr-card");
  });

  it("ignores bots, other hosts, bad bodies, and is off when VISIT_ALERTS=off", async () => {
    expect((await handleVisit(post(good, "uplink.krd", "Googlebot/2.1"), env)).status).toBe(204);
    expect((await handleVisit(post(good, "evil.example"), env)).status).toBe(403);
    expect((await handleVisit(post("nope"), env)).status).toBe(400);
    expect((await handleVisit(post({ ...good, path: "javascript:alert(1)" }), env)).status).toBe(422);
    expect((await handleVisit(post({ ...good, device: "fridge" }), env)).status).toBe(422);
    expect((await handleVisit(post("x".repeat(2000)), env)).status).toBe(413);
    expect((await handleVisit(post(good), { ...env, VISIT_ALERTS: "off" })).status).toBe(204);
    expect(sent).toHaveLength(0);
  });

  it("strips odd characters from visitor-controlled text", () => {
    const text = visitText({ ...good, device: "phone", ref: "<b>x</b>", source: "" }, {});
    expect(text).not.toMatch(/[<>]/);
  });

  it("rejects other methods", async () => {
    expect((await handleVisit(new Request("https://uplink.krd/api/visit"), env)).status).toBe(405);
  });
});
