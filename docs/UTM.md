# UTM naming list

Every link we share carries `utm_source` and `utm_campaign` (and `utm_medium` when useful), so Umami shows which channel brings visitors and leads. Lower case, hyphens, no spaces.

## utm_source (where the link is)

| Value | Use for |
| --- | --- |
| `instagram` | Instagram bio, posts, stories |
| `facebook` | Facebook page and posts |
| `whatsapp` | WhatsApp status, broadcast lists, messages we send |
| `tiktok` | TikTok bio and videos |
| `google` | Google Business Profile ("website" button) |
| `qr` | Printed QR codes (business card, flyer, shop sticker) |
| `email` | Email signature and emails |
| `referral` | Links we give to a client or partner to share |

## utm_medium (optional: what kind of link)

`bio` · `post` · `story` · `ad` · `card` · `flyer` · `signature`

## utm_campaign (why)

| Value | Use for |
| --- | --- |
| `launch-2027` | Launch posts |
| `profile` | Permanent links (bios, Google profile, signature) |
| `card` | Business cards |
| `case-<slug>` | Sharing one case study, e.g. `case-water-factory` |
| `<industry>-<month>` | A push to one industry, e.g. `restaurant-2027-02` |

## Examples

- Instagram bio: `https://<domain>/ckb?utm_source=instagram&utm_medium=bio&utm_campaign=profile`
- Business-card QR: `https://<domain>/?utm_source=qr&utm_medium=card&utm_campaign=card`
- Sharing the factory case study on Facebook: `https://<domain>/ckb/work/water-factory?utm_source=facebook&utm_medium=post&utm_campaign=case-water-factory`

The language redirect on `/` keeps the query string, so UTM tags survive it.

## Events we track (Umami, no cookies)

| Event | Data | When |
| --- | --- | --- |
| `whatsapp_click` | `source` | Any WhatsApp button (nav, menu, hero, picker-<industry>, case-study, contact, float, not-found, form-fallback) |
| `call_click` | `source` | Any call button |
| `form_sent` / `form_failed` | `status` on failure | Contact form result |
| `picker_select` | `industry` | Picker tab changed |
| `case_study_view` | `slug` | Case study opened |
| `language_switch` | `to` | Language changed |
