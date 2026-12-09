# Contact form: one-time setup (owner)

The form posts to `/api/contact` (a Cloudflare Pages Function). It needs four free accounts.
Put every value in **Cloudflare Pages → Settings → Environment variables** (Production and Preview), never in git.

| Step | Where | Variables |
| --- | --- | --- |
| 1. Turnstile (spam check) | Cloudflare dashboard → Turnstile → Add widget. Hostnames: your domain (and the Pages preview host if you want to test there). Mode: Managed. | `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` |
| 2. Email (Resend) | resend.com → sign up with the email that should receive leads → API Keys → Create (sending access). Until the domain is verified in Resend, mail can only go to that same email. | `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, later `CONTACT_FROM_EMAIL` (e.g. `Uplink Studio <hello@your-domain>`) |
| 3. Telegram alert | In Telegram, message **@BotFather** → `/newbot` → copy the token. Send any message to your new bot, then open `https://api.telegram.org/bot<TOKEN>/getUpdates` and copy `chat.id`. | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` |
| 4. Allowed hosts | The hostnames that may send the form, comma-separated, e.g. `uplink.krd,www.uplink.krd`. Leave empty to allow any host except `*.pages.dev`. | `ALLOWED_HOSTS` |

After changing variables, redeploy (Pages → Deployments → Retry).

## How it behaves

- Checks, in order: host and origin → size → hidden honeypot → fields (phone digits normalised) → Turnstile `siteverify` → email **and** Telegram in parallel.
- A lead counts as delivered if at least one of email or Telegram accepted it.
- Anything that fails (missing keys, Turnstile, both channels down, no network) shows the visitor
  "Send it on WhatsApp", with their name and message already written into the WhatsApp link.
- The site stores nothing. Leads exist only in your inbox and Telegram chat.

## Test it

1. On the live site, fill the form from a phone with a real message.
2. Within a minute it should arrive by email and in Telegram.
3. To see the fallback, temporarily remove `TELEGRAM_BOT_TOKEN` and `RESEND_API_KEY`, redeploy, send again: the WhatsApp button appears. Put them back.
