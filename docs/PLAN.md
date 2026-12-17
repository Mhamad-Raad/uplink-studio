# Uplink Studio website: architecture and plan

As of 2026-12-08. This plan went through two reviews: a self-review, then an independent review. Online version: https://claude.ai/artifact/TjRNDqoXmJTbtELhEAJZt1

## 1. Summary

We build the site in **6 iterations (0 to 5) to launch**, then a 7th (6) for growth. That's about **18–23 working days** for one developer. The goal is leads: a business owner in Slemani or Erbil should trust us and message us on WhatsApp, call, or send the form.

| Part | Choice |
| --- | --- |
| Framework | Next.js 16 (React 19, App Router), TypeScript strict |
| Rendering | Static export: plain HTML files, no server |
| Styling | Tailwind CSS with brand tokens |
| Languages | next-intl: Kurdish Sorani (`ckb`, default), Arabic, English; right-to-left for Kurdish and Arabic |
| Animation | CSS only (works before JavaScript loads); a few lines of React for the interactive parts. No animation library |
| 3D | CSS 3D cube from the design for everyone in v1; a WebGL desktop upgrade after launch |
| Content | Typed data files + MDX, checked by Zod |
| Contact | WhatsApp + phone call links, and a small form handled by a Cloudflare function |
| Hosting | Cloudflare Pages (free plan allows business sites) |
| Repo | `github.com/Mhamad-Raad/uplink-studio` |
| Running cost | Domain only; hosting $0. Paid native copywriting is the one real expense |

## 2. Scope and site map

| Page | Address (Kurdish shown) | In v1 | Notes |
| --- | --- | --- | --- |
| Home | `/ckb` | Yes | Hero, tickers, picker, process, work, facts, services, wordmark, contact |
| Case study | `/ckb/work/<slug>` | Yes | Problem, what we built, result, screenshots, WhatsApp and call buttons |
| Privacy | `/ckb/privacy` | Yes | Names every service that touches form data |
| Not found | `/ckb/404.html`, `/ar/404.html`, `/en/404.html` | Yes | One per language; Cloudflare Pages serves the nearest one |
| Language page | `/` | Yes | Visible links to all three languages; redirects as in section 5 |
| Industry pages | `/ckb/solutions/<industry>` | Later (6) | One page per business type, for Google |
| Blog | `/ckb/insights` | Later | Only if we commit to writing monthly |

- Arabic lives at `/ar/...` and English at `/en/...`. Case-study slugs are English in all three languages.
- **Out of scope for v1:** payments, client login, a CMS, a database, background video, WebGL, and the personal portfolio (that stays on the existing personal site).

## 3. Stack decisions

| Decision | Choice | Why | Rejected |
| --- | --- | --- | --- |
| Framework | Next.js 16, App Router | Real HTML per page and language, so Google reads Kurdish and Arabic pages; built-in metadata, sitemap and font tools | Vite + React SPA: Google sees mostly empty HTML |
| Rendering | Static export | Fastest, free hosting anywhere, little to attack | Server rendering: no page needs live data |
| Language | TypeScript strict | Catches content and prop mistakes | Plain JS |
| Styling | Tailwind + CSS variables | Fast; logical utilities flip for RTL | CSS Modules: slower for RTL and responsive work |
| Translations | next-intl (`ckb`, `ar`, `en`) | App Router and static support; per-component messages | react-i18next: more setup |
| Animation | CSS only; React state / `IntersectionObserver` trigger CSS for interactive parts | CSS starts at first paint; scroll-driven CSS works in Chrome and Safari 26+ behind `@supports`; keeps first-load JS at ~135 KB | Motion: the spike measured 152–164 KB first-load JS with it, over the 150 KB gate (see `docs/SPIKE.md`) |
| 3D | CSS 3D cube in v1 | No download, works on every phone, same look as the design. WebGL would mostly serve desktops: browsers round reported memory down and Safari hides it | React Three Fiber in v1: 3–4 days and ~250 KB |
| Content | TS + MDX + Zod | Owner is a developer; one file per change; build fails on missing fields | Headless CMS: extra server and cost |
| Contact form | Cloudflare Pages Function → Resend + Telegram | Instant phone alert, free, no server | EmailJS: keys in the browser, easier to spam |
| Hosting | Cloudflare Pages free | Business use allowed; 500 builds/month; unlimited bandwidth | Vercel Hobby: non-commercial use only. Vercel Pro ($20/month) is the fallback |
| Analytics | Umami Cloud Hobby (free) + Cloudflare Web Analytics | Custom events (WhatsApp clicks); no cookies; Cloudflare gives real-visitor speed data | Google Analytics: consent banner, heavier |
| Tooling | pnpm, Node 24 | Fast; matches the owner's setup | npm works too |

## 4. Architecture

Everything a visitor sees is a ready-made file on Cloudflare. The contact function is the only code that runs on request.

```
Build path:  GitHub repo → CI checks → static build (next build → HTML) → Cloudflare CDN (/ckb /ar /en)
Visit path:  Cloudflare CDN → visitor's phone (HTML first, CSS motion)
             visitor → WhatsApp chat (pre-written message) | phone call
             visitor → Umami (clicks and views)
             visitor → /api/contact (Cloudflare function) → after spam checks → Resend email + Telegram alert
```

### Folder structure

```
uplink-studio/
  CLAUDE.md
  docs/                           PLAN.md, ITERATIONS.md, DESIGN.md, BRAND.md, design/
  .github/workflows/ci.yml        checks on every pull request
  functions/api/contact.ts        Cloudflare function: form → email + Telegram
  messages/                       interface words per language
    ckb.json  ar.json  en.json
  public/
    _headers                      security headers (not the CSP)
    _redirects                    *.pages.dev and www → real domain
    img/work/<slug>/              case-study screenshots (AVIF/WebP, 3 sizes)
    og/                           share images, one per language
  scripts/
    images.mjs                    sharp: makes 480/960/1600 px AVIF + WebP
    csp.mjs                       after build: per-page CSP meta with script hashes
  src/
    app/
      page.tsx                    "/" language page with links + redirect script
      [locale]/
        layout.tsx                <html lang dir>, the language's font, navbar, footer
        page.tsx                  home
        work/[slug]/page.tsx      case study
        privacy/page.tsx
        not-found.tsx             emitted as /<locale>/404.html
      sitemap.ts  robots.ts
    components/
      layout/      Navbar, MobileMenu, LanguageSwitch, Footer, ScrollProgress
      sections/    Intro, Hero, CssCube, Tickers, KineticText, SolutionsPicker,
                   Process, Work, Facts, Services, BigWordmark, Contact
      ui/          Button, WhatsAppButton, CallButton, MotionPause, Card, Pill,
                   Reveal, ResponsiveImage, SectionHeading
    content/       projects.ts, industries.ts, services.ts, steps.ts, site.ts
                   work/<slug>.<locale>.mdx
    lib/           i18n (routing, request), whatsapp.ts, phone.ts, format.ts,
                   analytics.ts, schemas.ts
    styles/        globals.css, tokens.css, motion.css
  tests/           unit (Vitest), e2e (Playwright)
```

### Components

- **Server components by default.** Every section renders to HTML at build time, readable before any JavaScript.
- **Client components only for:** Navbar (menu state), SolutionsPicker (tabs), Reveal, MotionPause, the live order card, and the contact form. Each gets only its own messages.
- **`WhatsAppButton`** is used everywhere. It takes a `source` prop (`hero`, `picker-clinic`, `contact`…) that picks a pre-written message in the visitor's language and logs a click event. **`CallButton`** (`tel:`) sits beside it.
- **Images:** `next/image` can't resize in a static export. `scripts/images.mjs` makes the sizes and `ResponsiveImage` uses `<picture>` with `srcset`.
- **Fonts:** the Kurdish/Arabic font loads only on `/ckb` and `/ar`, and the Latin fonts aren't preloaded there.
- **Formatting:** every number and date goes through `lib/format.ts` with `-u-nu-latn`.

### Content model

```ts
type L10n = { ckb: string; ar: string; en: string };

type Project = {
  slug: string;                       // "jiyan-water-factory"
  client: L10n;
  industry: IndustryId;               // "factory" | "restaurant" | "clinic" | "shop" | "school" | "property" | "other"
  kind: "software" | "network" | "app" | "web";
  headlineNumber?: string;            // "×2", "Live"
  problem: L10n;
  built: L10n[];
  result?: L10n;
  images: { src: string; alt: L10n }[];
  featured: boolean;
  order: number;
  permission: "named" | "anonymous";  // never store the permission message itself in the repo
};

type Industry = {
  id: IndustryId;
  label: L10n;
  problem: L10n;
  builds: L10n[];
  proofProject?: string;              // slug of a real project, if any
  whatsappMessage: L10n;
};
```

- Long case-study text lives in `src/content/work/<slug>.<locale>.mdx`.
- Interface words (menu, buttons, headings) live in `messages/<locale>.json`.

## 5. Languages and right-to-left

| Topic | Rule |
| --- | --- |
| Locale codes | `ckb`, `ar`, `en`, used for URLs, `<html lang>` and all formatting. Never `ku` (means Kurmanji, Latin script) |
| First visit to `/` | A small page with three visible language links. A tiny script sends visitors to `/en` (owner decision, 2026-12-09). Kurdish and Arabic by click. A manual choice is remembered in `localStorage` (no cookie) |
| Direction | `lang="ckb" dir="rtl"`, `lang="ar" dir="rtl"`, `lang="en" dir="ltr"` |
| Layout | Logical CSS only; lint rule against `left`/`right`; Kurdish is the development default |
| Mirroring | Arrows, ticker direction, progress bar and card tilt flip in RTL. Logos, the cube, numbers, phone numbers and code do not |
| Fonts | Latin: Space Grotesk + JetBrains Mono. Kurdish/Arabic: Vazirmatn (full Sorani letter coverage: ڕ ڵ ە ۆ ێ; the spike confirms). Self-hosted, only needed subsets |
| Type | Arabic script needs ~10% more line height. Giant headlines are written separately per language with their own line breaks |
| Numbers | Western digits everywhere via `-u-nu-latn`. Phone inputs accept and convert ٠–٩ and ۰–۹ |
| SEO | `hreflang="ku"` for Sorani pages (Google accepts only two-letter codes), `ar`, `en`, `x-default` → `/`. Own title, description and share image per language |
| Language switch | Keeps the visitor on the same page |

**Copywriting workflow:**
1. **Kurdish first**, written by a native writer, not translated from English.
2. **Arabic** by a paid native Arabic copywriter.
3. **English** last, written from the Kurdish.
4. Writers start in Iteration 1 from a copy brief (sections, word limits per headline, tone).
5. The owner approves Kurdish; a second native reader approves Arabic.
6. A test fails the build if any key or content field is missing in any language.

## 6. Motion and the cube

The hero must be readable at first paint, with no JavaScript.

**Load order:**
1. HTML, the language's font and the hero text arrive. The text is opaque; its slide-up animates `transform` only, in CSS.
2. **Intro curtain:** desktop only, first visit only, at most 1.2 s, CSS.
   - An inline `<head>` script adds a class before first paint that turns it off on repeat visits, phones, Save-Data, reduced motion and case-study pages.
   - If that script fails, a CSS timeout removes the curtain after 1.5 s.
3. The CSS cube, tickers and wordmark stripes run on CSS keyframes from first paint.
4. After hydration, small client components add the picker switch, in-view reveals and the live order card. They only toggle classes or state; the animation itself is CSS.

| Effect | Tool | Notes |
| --- | --- | --- |
| Intro curtain | CSS | Desktop, first visit only; skippable by click or key |
| Headline slide-up | CSS | Transform only; 0.15 s stagger |
| CSS 3D cube, orbiting squares, grid floor | CSS | Mouse tilt on desktop via one CSS variable set by a tiny script |
| Section fade-ins | `Reveal` (`IntersectionObserver`) + CSS | Content visible without JavaScript |
| "TAILORED · NOT TEMPLATED" slide | CSS scroll-driven, `@supports` | Static where unsupported; flips in RTL |
| Scroll progress line | CSS scroll-driven, `@supports` | Hidden where unsupported |
| Tickers | CSS keyframes | Paused off screen; pause button |
| Picker switch | React state + CSS keyframe on the new panel | Tested in the spike |
| Card tilt, button glow | CSS | Hover effects desktop only |
| Live order card | React state + timer | Desktop only; stops when hidden; pause button |
| UPLINK stripes | CSS | Pause button |

- **Reduced motion:** no intro, no sliding, no ticker movement, a still cube, instant reveals.
- **Pause button:** removed at the owner's request (2026-12-16). Reduced motion still stops everything, and loops pause off screen. Known trade-off: WCAG 2.2.2 (pause, stop, hide) is no longer met for the looping parts.
- **After launch:** an optional WebGL cube for desktops only, in plain three.js, lazy-loaded behind the CSS cube.

## 7. Leads and contact

### WhatsApp and calls

- `lib/whatsapp.ts` builds `https://wa.me/964XXXXXXXXXX?text=<message>`.
- Each button sends a pre-written message in the visitor's language saying where they came from.
- **Places:** navbar, hero, each picker tab, each case study, contact section, mobile menu, 404 pages.
- A floating WhatsApp button appears on phones after the hero.
- A `tel:` call button sits beside WhatsApp in the hero, contact section and mobile menu.
- **UTM tags:** every link we share (Instagram, Facebook, ads, business-card QR) carries `utm_source` and `utm_campaign` from one written naming list.
- **In-app browsers:** test in the Facebook and Instagram in-app browsers (WhatsApp links, language memory, cube).

### Contact form

| Field | Required | Notes |
| --- | --- | --- |
| Name | Yes | |
| Phone / WhatsApp | Yes | `dir="ltr"`, `inputmode="tel"`; converts ٠–٩/۰–۹, spaces, dashes; accepts 07xx and +964 |
| Email | No | `dir="ltr"`; becomes the reply address when valid; a typo never blocks the lead |
| Business type | Yes | Same list as the picker |
| What do you need? | Yes | Max 500 characters |
| City | No | Slemani, Erbil, Baghdad, Another city (opens a text box) |

- **Path:** browser → `/api/contact` → checks → Resend email **and** Telegram message → thank-you with a WhatsApp button.
- **If sending fails:** show "Message us on WhatsApp instead", with their text already filled into the WhatsApp link.
- **Spam protection:**
  - Turnstile, verified with `siteverify` on the server (the main defence)
  - a hidden honeypot field
  - requests whose host is `*.pages.dev` are rejected
  - if spam still gets through, add a per-IP counter in Cloudflare KV
- **Privacy:** the site stores nothing. The privacy page names Cloudflare, Resend, Telegram and Umami, and what each sees.

### Events (Umami)

| Event | When | Why |
| --- | --- | --- |
| `whatsapp_click` + source | Any WhatsApp button | Which section brings leads |
| `call_click` + source | Any call button | Phone vs WhatsApp |
| `form_sent` / `form_failed` | Form result | Form health and use |
| `picker_select` + industry | Picker tab | Which businesses are interested |
| `case_study_view` + slug | Case study opened | Which proof works |
| `language_switch` + to | Language changed | Is Kurdish-first right? |
| UTM tags | Visit from a shared link | Which channel works |

## 8. Quality targets

| Measure | Target | Type |
| --- | --- | --- |
| First-load JavaScript per page | under 150 KB gzipped (size-limit) | Hard gate |
| Total Blocking Time (lab) | under 200 ms | Warning only (owner, 2026-12-08: React + Next.js alone use ~180 ms on the CI runner) |
| Largest Contentful Paint (lab, median of 3) | under 2.5 s | Hard gate |
| Cumulative Layout Shift | under 0.1 | Hard gate |
| Each image | under 150 KB, AVIF/WebP | Hard gate |
| Lighthouse mobile scores (median of 3) | Perf 90+, A11y 100, BP 100, SEO 100 | Advisory |
| INP (real visitors) | under 200 ms | Field, after launch |

**Accessibility (WCAG 2.2 AA):**
- Contrast 4.5:1 for text, 3:1 for large text.
- Visible focus, a skip link, focus trap in the menu, Escape closes it.
- Real buttons and links; `aria-label` on icon-only buttons; the picker is built as proper tabs.
- Touch targets at least 44 × 44 px.
- A pause button for moving content, plus reduced motion support.
- The decorative cube and tickers are hidden from screen readers.
- Phone and number fields stay left-to-right inside right-to-left pages.

**SEO:**
- Unique title, description and share image per page and per language. Check the WhatsApp link preview in a real chat.
- Sitemap, robots, canonical URLs and hreflang (`ku`, `ar`, `en`, `x-default`).
- Structured data: `ProfessionalService` (Slemani, Erbil and Baghdad service area, phone, hours, services) and `CreativeWork` per case study.
- Search Console, Bing Webmaster and Google Business Profile all start in Iteration 0.
- `*.pages.dev` and `www` redirect to the domain.

**Security:**
- **CSP:** a per-page CSP meta tag written by `scripts/csp.mjs`, with that page's script hashes.
  - `style-src` allows `'unsafe-inline'` (animation libraries write inline styles).
  - Allowed hosts: `challenges.cloudflare.com`, Umami, `cloudflareinsights.com`.
- **`_headers`:** HSTS, `frame-ancestors 'none'`, nosniff, Referrer-Policy, Permissions-Policy. The function sets its own headers in code, because `_headers` doesn't apply to it.
- **Secrets** live only in Cloudflare environment variables. Client permissions are kept privately.
- **Server-side checks:** Zod validation after digit normalising.
- **Updates:** Dependabot monthly; `pnpm audit --prod` in CI; Next.js security releases applied within a week.

## 9. Workflow

### Repository and branches

- `main` is protected: pull requests only, CI green.
- **Branches:** `feat/i<N>-<name>` / `fix/i<N>-<name>`. Small pull requests, squash merged.
- **Commits:** Conventional Commits.
- **Milestones and issues:** a milestone per iteration and an issue per task.
- **Releases:** a tag `v0.<N>.0` plus a release at the end of each iteration; `v1.0.0` at launch.

### CI checks on every pull request

| Check | Tool | Fails when |
| --- | --- | --- |
| Types | `tsc --noEmit` | Any type error |
| Lint + format | ESLint (incl. no `left`/`right`), Prettier | Any error |
| Content | Vitest + Zod | Invalid content, a missing translation, or `[PLACEHOLDER` text (from Iteration 3) |
| Unit tests | Vitest | Any failure (incl. phone normalising and `-u-nu-latn` formatting) |
| Build | `next build` + images + CSP scripts | Build fails |
| Bundle size | size-limit | Over budget |
| End-to-end | Playwright: Chrome + WebKit, phone + desktop, `ckb`/`ar`/`en` | Navigation, language switch, RTL, menu, picker, pause, form, WhatsApp or call links break |
| Lighthouse | Lighthouse CI, median of 3, mobile | Lab hard gates fail; scores only warn |
| Dependencies | `pnpm audit --prod` | High or critical vulnerability |

### Environments

| Environment | Address | Updated by |
| --- | --- | --- |
| Local | `localhost:3000` | `pnpm dev` (`wrangler pages dev` for the function, with test keys) |
| Preview | `<branch>.uplink-studio.pages.dev` | Every pull request |
| Production | the real domain | Merge to `main` |

### Domain and DNS

- **When:** bought in Iteration 0. Compare `.com`, `.iq` and `.krd`.
- **DNS:** on Cloudflare, with registrar lock and 2FA.
- **Email:** `hello@<domain>` through Cloudflare Email Routing to the owner's Gmail. Every service account uses that business email.
- **Redirects:** `www` and `*.pages.dev` go to the bare domain; `http` goes to `https`.

## 10. Risks

| Risk | Plan |
| --- | --- |
| Kurdish and Arabic copy arrives late or reads badly | Named and paid writers, starting in Iteration 1, with native approval gates |
| Slow on cheap phones or in in-app browsers | CSS first; hero works without JavaScript; size and TBT gates; intro off on phones; in-app browser tests |
| Giant headlines break in Kurdish or Arabic | Headlines written per language; checked at 390 px |
| Clients don't agree to be named | Show them anonymously, with blurred screenshots |
| Form spam | Turnstile, honeypot, host check; KV counter if needed |
| A spike check fails | Change the plan before Iteration 1 |
| A free service changes its plan | Each sits behind one small file; Vercel Pro is the hosting fallback |
| Scope creep | Anything not in v1 goes to Iteration 6 |

## 11. Launch checklist

- [ ] All three languages read by a native speaker on a phone
- [ ] Hero readable with JavaScript turned off
- [ ] No placeholder text; every image has alt text in three languages
- [ ] Every WhatsApp and call button opens the right chat or number
- [ ] Test form arrives by email and Telegram within a minute; a forced failure shows the WhatsApp fallback
- [ ] Lab gates met on home and a case study
- [ ] Tested on a real Android, a real iPhone, and the Facebook and Instagram in-app browsers
- [ ] Pause button, reduced motion and keyboard checks pass
- [ ] WhatsApp link preview correct in each language
- [ ] Domain on `https`; `www`, `http` and `*.pages.dev` redirect
- [ ] Sitemap submitted; hreflang checked; Google Business Profile links to the site
- [ ] Client permissions saved privately
- [ ] Analytics shows page views, a test WhatsApp click and a UTM-tagged visit

## 12. Sources

- [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports)
- [next-intl routing](https://next-intl.dev/docs/routing/configuration)
- [Vercel fair use (Hobby non-commercial)](https://vercel.com/docs/limits/fair-use-guidelines)
- [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/)
- [Cloudflare Pages headers](https://developers.cloudflare.com/pages/configuration/headers/)
- [Cloudflare Pages serving and 404](https://developers.cloudflare.com/pages/configuration/serving-pages/)
- [Cloudflare rate limiting](https://developers.cloudflare.com/waf/rate-limiting-rules/)
- [Google hreflang](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Umami Cloud](https://docs.umami.is/docs/cloud)
- [Safari 26 features](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/)
- [WCAG 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
