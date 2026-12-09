# Analytics and uptime: one-time setup (owner)

All free. Nothing here uses cookies or stores personal data.

## 1. Umami Cloud (events and UTM)

1. Sign up at cloud.umami.is (free Hobby plan).
2. Add a website with your domain. Copy its **Website ID**.
3. Cloudflare Pages → Settings → Environment variables → `NEXT_PUBLIC_UMAMI_WEBSITE_ID` = that ID (Production). Redeploy.
4. Open the site, click a WhatsApp button, and check Umami → Events: `whatsapp_click` appears.

Events and the UTM list: `docs/UTM.md`.

## 2. Cloudflare Web Analytics

Cloudflare Pages → your project → Metrics → Web Analytics → Enable. Cloudflare adds its beacon by itself; the site's CSP already allows it.

## 3. Uptime monitor

Free at uptimerobot.com (50 monitors, 5-minute checks). Add two HTTP(s) monitors with alerts to your email or Telegram:

| Monitor | URL | Up when |
| --- | --- | --- |
| Site | `https://<domain>/ckb` | status 200 |
| Contact form | `https://<domain>/api/contact` | status 200 |

`GET /api/contact` returns 200 only when Turnstile and at least one of email/Telegram are configured, so the monitor also warns you if a key goes missing.
