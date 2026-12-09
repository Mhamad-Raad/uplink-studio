/**
 * Visit alert, run by the Cloudflare Pages Function in functions/api/visit.ts.
 * The page sends one small beacon per visitor per day; this turns it into a Telegram message.
 * No personal data: no IP, no name. City and country come from Cloudflare's own lookup.
 * Set VISIT_ALERTS=off in Cloudflare to switch it off without a deploy.
 */
import { z } from "zod";
import { allowedHost, reply, type Env as ContactEnv } from "./contact";

export type Env = ContactEnv & { VISIT_ALERTS?: string };

type CfInfo = { city?: string; country?: string };

const MAX_BYTES = 1024;
const done = () => new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|whatsapp|telegram/i;

const Visit = z.object({
  path: z
    .string()
    .max(200)
    .regex(/^\/[\w\-/]*$/),
  ref: z.string().max(100).optional().default(""),
  source: z.string().max(60).optional().default(""),
  device: z.enum(["phone", "tablet", "computer"]),
});
export type Visit = z.infer<typeof Visit>;

const clean = (s: string) => s.replace(/[^\p{L}\p{N} .\-_/]/gu, "").slice(0, 60);

export function visitText(v: Visit, cf: CfInfo): string {
  const place =
    [cf.city, cf.country]
      .filter(Boolean)
      .map((s) => clean(String(s)))
      .join(", ") || "unknown place";
  const from = clean(v.source) || clean(v.ref) || "direct";
  return [
    `👀 New visitor`,
    `From: ${place}`,
    `Device: ${v.device}`,
    `Came from: ${from}`,
    `Page: ${v.path}`,
  ].join("\n");
}

export async function handleVisit(request: Request, env: Env, cf: CfInfo = {}): Promise<Response> {
  if (request.method !== "POST") return reply(405, { ok: false });
  if (env.VISIT_ALERTS === "off" || !env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) return done();
  if (!allowedHost(request, env)) return reply(403, { ok: false });
  if (BOT.test(request.headers.get("user-agent") ?? "")) return done();

  const raw = await request.text();
  if (raw.length > MAX_BYTES) return reply(413, { ok: false });
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return reply(400, { ok: false });
  }
  const parsed = Visit.safeParse(json);
  if (!parsed.success) return reply(422, { ok: false });

  const res = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      chat_id: env.TELEGRAM_CHAT_ID,
      text: visitText(parsed.data, cf),
      disable_web_page_preview: true,
      disable_notification: true,
    }),
  });
  return res.ok ? done() : reply(502, { ok: false });
}
