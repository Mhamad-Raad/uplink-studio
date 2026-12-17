import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { handleContact, leadText, type Env } from "../../src/server/contact";

const env: Env = {
  TURNSTILE_SECRET_KEY: "secret",
  RESEND_API_KEY: "re_key",
  CONTACT_TO_EMAIL: "owner@example.com",
  TELEGRAM_BOT_TOKEN: "bot",
  TELEGRAM_CHAT_ID: "42",
  ALLOWED_HOSTS: "uplink.krd,www.uplink.krd",
};

const good = {
  name: "Karwan",
  phone: "٠٧٥٠ ١٢٣ ٤٥٦٧",
  business: "factory",
  need: "We need a stock system.",
  city: "slemani",
  locale: "ckb",
  token: "tok",
  website: "",
};

const post = (body: unknown, host = "uplink.krd", extra: Record<string, string> = {}) =>
  new Request(`https://${host}/api/contact`, {
    method: "POST",
    headers: { "content-type": "application/json", origin: `https://${host}`, ...extra },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

type Call = { url: string; init?: RequestInit };
let calls: Call[];
let turnstile: { success: boolean; hostname: string };
let resendOk: boolean;
let telegramOk: boolean;

beforeEach(() => {
  calls = [];
  turnstile = { success: true, hostname: "uplink.krd" };
  resendOk = true;
  telegramOk = true;
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init?: RequestInit) => {
      calls.push({ url, init });
      if (url.includes("siteverify")) return Response.json(turnstile);
      if (url.includes("resend")) return new Response("{}", { status: resendOk ? 200 : 500 });
      if (url.includes("telegram")) return new Response("{}", { status: telegramOk ? 200 : 500 });
      throw new Error(`unexpected fetch ${url}`);
    }),
  );
});
afterEach(() => vi.unstubAllGlobals());

describe("POST /api/contact", () => {
  it("delivers a valid lead by email and Telegram, with the phone normalised", async () => {
    const res = await handleContact(post(good), env);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    const email = calls.find((c) => c.url.includes("resend"))!;
    const tg = calls.find((c) => c.url.includes("telegram"))!;
    expect(JSON.parse(email.init!.body as string).text).toContain("+9647501234567");
    expect(JSON.parse(tg.init!.body as string)).toMatchObject({ chat_id: "42" });
    expect(JSON.parse(tg.init!.body as string).parse_mode).toBeUndefined();
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
  });

  it("rejects other methods", async () => {
    const res = await handleContact(new Request("https://uplink.krd/api/contact", { method: "PUT" }), env);
    expect(res.status).toBe(405);
  });

  it("GET is a health check: 200 when it can deliver, 503 when not", async () => {
    const get = () => new Request("https://uplink.krd/api/contact");
    expect((await handleContact(get(), env)).status).toBe(200);
    expect((await handleContact(get(), { ...env, TURNSTILE_SECRET_KEY: "" })).status).toBe(503);
    const noChannels = { ...env, RESEND_API_KEY: "", TELEGRAM_BOT_TOKEN: "" };
    expect((await handleContact(get(), noChannels)).status).toBe(503);
    expect(calls).toHaveLength(0);
  });

  it("rejects *.pages.dev and unknown hosts", async () => {
    expect((await handleContact(post(good, "uplink.pages.dev"), env)).status).toBe(403);
    expect((await handleContact(post(good, "evil.com"), env)).status).toBe(403);
    const noList = { ...env, ALLOWED_HOSTS: "" };
    expect((await handleContact(post(good, "abc.uplink.pages.dev"), noList)).status).toBe(403);
    expect(calls).toHaveLength(0);
  });

  it("rejects a cross-origin post", async () => {
    const res = await handleContact(post(good, "uplink.krd", { origin: "https://evil.com" }), env);
    expect(res.status).toBe(403);
  });

  it("rejects oversized and broken bodies", async () => {
    expect((await handleContact(post({ ...good, need: "x".repeat(5000) }), env)).status).toBe(413);
    expect((await handleContact(post("{not json"), env)).status).toBe(400);
  });

  it("silently accepts but drops honeypot submissions", async () => {
    const res = await handleContact(post({ ...good, website: "http://spam" }), env);
    expect(res.status).toBe(200);
    expect(calls).toHaveLength(0);
  });

  it("names the bad field", async () => {
    for (const [field, value] of [
      ["phone", "123"],
      ["name", ""],
      ["business", "bank"],
      ["need", "x".repeat(501)],
    ] as const) {
      const res = await handleContact(post({ ...good, [field]: value }), env);
      expect(res.status, field).toBe(422);
      expect(await res.json()).toMatchObject({ error: "invalid", field });
    }
    expect(calls).toHaveLength(0);
  });

  it("refuses when Turnstile fails or the hostname differs", async () => {
    turnstile = { success: false, hostname: "uplink.krd" };
    expect((await handleContact(post(good), env)).status).toBe(403);
    turnstile = { success: true, hostname: "other.com" };
    expect((await handleContact(post(good), env)).status).toBe(403);
    expect(calls.some((c) => c.url.includes("resend"))).toBe(false);
  });

  it("fails closed without a Turnstile secret", async () => {
    const res = await handleContact(post(good), { ...env, TURNSTILE_SECRET_KEY: undefined });
    expect(res.status).toBe(500);
  });

  it("counts as delivered if one channel works, fails if none", async () => {
    resendOk = false;
    expect((await handleContact(post(good), env)).status).toBe(200);
    telegramOk = false;
    const res = await handleContact(post(good), env);
    expect(res.status).toBe(502);
    expect(await res.json()).toMatchObject({ error: "delivery" });
  });

  it("lead text has a WhatsApp link to the visitor", () => {
    const text = leadText({
      ...good,
      phone: "+9647501234567",
      business: "factory",
      city: "",
      locale: "ar",
    } as never);
    expect(text).toContain("https://wa.me/9647501234567");
    expect(text).toContain("City: -");
  });

  it("shows the city the visitor typed", async () => {
    const res = await handleContact(post({ ...good, city: "other", cityOther: " Duhok " }), env);
    expect(res.status).toBe(200);
    const email = calls.find((c) => c.url.includes("resend"))!;
    expect(JSON.parse(email.init!.body as string).text).toContain("City: Duhok");
  });

  it("email is optional, and becomes the reply address only when valid", async () => {
    const sent = async (email?: string) => {
      calls = [];
      expect((await handleContact(post({ ...good, email }), env)).status).toBe(200);
      return JSON.parse(calls.find((c) => c.url.includes("resend"))!.init!.body as string);
    };
    const ok = await sent("karwan@example.com");
    expect(ok.reply_to).toBe("karwan@example.com");
    expect(ok.text).toContain("Email: karwan@example.com");
    const typo = await sent("karwan@example");
    expect(typo.reply_to).toBeUndefined();
    expect(typo.text).toContain("Email: karwan@example");
    expect((await sent("")).text).toContain("Email: -");
    expect((await sent()).reply_to).toBeUndefined();
  });

  it("accepts Baghdad", async () => {
    expect((await handleContact(post({ ...good, city: "baghdad" }), env)).status).toBe(200);
  });
});
