/**
 * The contact form backend, run by the Cloudflare Pages Function in functions/api/contact.ts.
 * Plain fetch only (no SDKs). Relative imports, because Cloudflare bundles functions/ on its own.
 *
 * Order of checks: method → host/origin → size → honeypot → fields (after phone normalising)
 * → Turnstile siteverify → send email (Resend) and Telegram alert in parallel.
 * A lead counts as delivered if at least one channel accepted it.
 */
import { z } from "zod";
import { IndustryId } from "../lib/schemas";
import { normalizePhone } from "../lib/phone";

export type Env = {
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  CONTACT_FROM_EMAIL?: string;
  CONTACT_TO_EMAIL?: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
  /** Comma-separated hostnames that may post, e.g. "uplink.krd,www.uplink.krd,preview.uplink.pages.dev". */
  ALLOWED_HOSTS?: string;
};

const MAX_BYTES = 4096;

const Lead = z.object({
  name: z.string().trim().min(1).max(80),
  phone: z
    .string()
    .max(40)
    .transform(
      (v, ctx) => normalizePhone(v) ?? (ctx.addIssue({ code: "custom", message: "phone" }), z.NEVER),
    ),
  /** Optional. Kept as typed even if it looks wrong: a typo must never lose the lead. */
  email: z.string().trim().max(120).optional().default(""),
  business: IndustryId,
  need: z.string().trim().min(1).max(500),
  city: z.enum(["slemani", "erbil", "baghdad", "other", ""]).optional().default(""),
  /** Typed by the visitor when they pick "Another city". */
  cityOther: z.string().trim().max(60).optional().default(""),
  locale: z.enum(["ckb", "ar", "en"]),
  token: z.string().min(1).max(2048),
});
export type Lead = z.infer<typeof Lead>;

const headers = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
  "x-content-type-options": "nosniff",
  "referrer-policy": "no-referrer",
  "x-frame-options": "DENY",
  "content-security-policy": "default-src 'none'; frame-ancestors 'none'",
};

export const reply = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers });

export function allowedHost(request: Request, env: Env): string | null {
  const host = new URL(request.url).hostname;
  const list = (env.ALLOWED_HOSTS ?? "")
    .split(",")
    .map((h) => h.trim())
    .filter(Boolean);
  if (list.length ? !list.includes(host) : host.endsWith(".pages.dev")) return null;
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).hostname !== host) return null;
  return host;
}

async function verifyTurnstile(token: string, ip: string | null, host: string, secret: string) {
  const body = new FormData();
  body.append("secret", secret);
  body.append("response", token);
  if (ip) body.append("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body,
  });
  if (!res.ok) return false;
  const data = (await res.json()) as { success?: boolean; hostname?: string };
  // Cloudflare's test keys report "example.com"; real keys report the page's host.
  return data.success === true && (data.hostname === host || data.hostname === "example.com");
}

const businessLabel: Record<string, string> = {
  factory: "Factory",
  restaurant: "Restaurant & café",
  clinic: "Clinic & pharmacy",
  shop: "Shop & market",
  school: "School & center",
  property: "Real estate & hotel",
  other: "Something else",
};

export function leadText(lead: Lead): string {
  return [
    `New lead from the website (${lead.locale})`,
    ``,
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    `WhatsApp: https://wa.me/${lead.phone.slice(1)}`,
    `Email: ${lead.email || "-"}`,
    `Business: ${businessLabel[lead.business]}`,
    `City: ${(lead.city === "other" && lead.cityOther) || lead.city || "-"}`,
    ``,
    lead.need,
  ].join("\n");
}

async function sendEmail(lead: Lead, env: Env) {
  if (!env.RESEND_API_KEY || !env.CONTACT_TO_EMAIL) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL || "Uplink Studio <onboarding@resend.dev>",
      to: [env.CONTACT_TO_EMAIL],
      // "Reply" in the inbox answers the visitor. Only with a valid address, or Resend rejects the email.
      ...(z.email().safeParse(lead.email).success ? { reply_to: lead.email } : {}),
      subject: `New lead: ${lead.name} (${businessLabel[lead.business]})`,
      text: leadText(lead),
    }),
  });
  return res.ok;
}

async function sendTelegram(lead: Lead, env: Env) {
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) return false;
  const res = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    // Plain text, no parse_mode: visitor input can't inject formatting or links.
    body: JSON.stringify({
      chat_id: env.TELEGRAM_CHAT_ID,
      text: leadText(lead),
      disable_web_page_preview: true,
    }),
  });
  return res.ok;
}

export async function handleContact(request: Request, env: Env): Promise<Response> {
  // Health check for the uptime monitor: 200 only when the form can actually deliver.
  if (request.method === "GET" || request.method === "HEAD") {
    const ready =
      !!env.TURNSTILE_SECRET_KEY &&
      (!!(env.RESEND_API_KEY && env.CONTACT_TO_EMAIL) || !!(env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID));
    return reply(ready ? 200 : 503, { ok: ready });
  }
  if (request.method !== "POST") return reply(405, { ok: false, error: "method" });

  const host = allowedHost(request, env);
  if (!host) return reply(403, { ok: false, error: "host" });

  const raw = await request.text();
  if (raw.length > MAX_BYTES) return reply(413, { ok: false, error: "size" });

  let json: Record<string, unknown>;
  try {
    json = JSON.parse(raw);
  } catch {
    return reply(400, { ok: false, error: "json" });
  }

  // Honeypot: humans never see this field. Pretend it worked so bots don't learn.
  if (typeof json.website === "string" && json.website !== "") return reply(200, { ok: true });

  const parsed = Lead.safeParse(json);
  if (!parsed.success) {
    const field = String(parsed.error.issues[0]?.path[0] ?? "form");
    return reply(422, { ok: false, error: "invalid", field });
  }

  if (!env.TURNSTILE_SECRET_KEY) return reply(500, { ok: false, error: "config" });
  const human = await verifyTurnstile(
    parsed.data.token,
    request.headers.get("cf-connecting-ip"),
    host,
    env.TURNSTILE_SECRET_KEY,
  );
  if (!human) return reply(403, { ok: false, error: "turnstile" });

  const [email, telegram] = await Promise.allSettled([
    sendEmail(parsed.data, env),
    sendTelegram(parsed.data, env),
  ]);
  const delivered = [email, telegram].some((r) => r.status === "fulfilled" && r.value);
  if (!delivered) return reply(502, { ok: false, error: "delivery" });
  return reply(200, { ok: true });
}
