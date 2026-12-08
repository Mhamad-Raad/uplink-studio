# Iterations

Work them in order. Tick items as their pull requests merge. Each iteration ends with a version tag (`v0.<N>.0`) and a short GitHub release. A **gate** needs the owner's OK in chat before the next iteration starts.

| # | Name | Size (working days) | Ends with |
| --- | --- | --- | --- |
| 0 | Foundations and spike | 3–4 | Gate: spike passes |
| 1 | Static site, right-to-left first | 5–6 | Gate: native readers approve the layout |
| 2 | Motion | 2–3 | |
| 3 | Real content and case studies | 3–5 | Gate: client permissions + copy approved |
| 4 | Leads and tracking | 2 | |
| 5 | SEO, final checks and launch | 3 | Gate: owner says go → `v1.0.0` |
| 6 | Growth | ongoing | |

---

## Iteration 0: Foundations and spike (3–4 days) → `v0.0.1` spike, `v0.1.0` foundations

**Goal:** a wired project, a real domain, and the riskiest assumptions proven before anything is built on them.

- [x] Git setup: `git init`, first commit with `CLAUDE.md` + `docs/` + `README.md`, push to `github.com/Mhamad-Raad/uplink-studio`
- [x] Next.js 16 + TypeScript strict + Tailwind + pnpm, static export (`output: 'export'`)
- [x] next-intl with `ckb` (default), `ar`, `en`; `[locale]` routes; `ckb` as the dev default
- [x] ESLint rule (or stylelint/Tailwind plugin) that blocks physical `left`/`right` styles; Prettier
- [x] Brand tokens in `src/styles/tokens.css` (see `docs/DESIGN.md`); Vazirmatn for `ckb`/`ar`, Space Grotesk + JetBrains Mono for Latin, loaded per language
- [x] Vitest, Playwright, size-limit, Lighthouse CI (advisory); GitHub Actions `ci.yml` running all of them
- [x] Branch protection on `main` (PR + green checks) via `gh api`
- [ ] Cloudflare Pages project connected to the repo; preview per pull request (owner connects the account)
- [x] `.env.example` with variable names only
- [x] README: run, build, add a project, add a translation
- [ ] **Owner tasks, started now:** buy the domain (`.com` / `.iq` / `.krd`), move DNS to Cloudflare, add Search Console, start Google Business Profile verification

**Spike (1.5–2 days, on a throwaway branch `spike/i0-risks`).** Prove each of these and write the results into a short `docs/SPIKE.md`:

1. `next build` with static export writes `/ckb`, `/ar`, `/en` pages with the right `lang` and `dir`
2. `ckb` dates and plurals format correctly, with 0–9 digits via `-u-nu-latn`
3. First-load JavaScript with next-intl (per-component messages) + Motion `LazyMotion` stays under 150 KB gzipped (failed with Motion; Motion dropped, owner OK 2026-12-08)
4. A per-page CSP meta tag (script hashes from a post-build script) works with Turnstile and the page still runs
5. Every Sorani letter (ڕ ڵ ە ۆ ێ and the rest) renders in Vazirmatn

**Gate:** the spike passes. If a check fails, stop, report it in two or three lines, propose a plan change and wait.

**Done when:** a "Hello Uplink" page in three languages deploys to a Cloudflare preview from a pull request, and CI is green.

---

## Iteration 1: Static site, right-to-left first (5–6 days) → `v0.2.0`

**Goal:** every section from the design, built in the Kurdish layout first, responsive, with no animation yet.

- [x] Layout: Navbar (desktop) + MobileMenu (under 1080 px), Footer, skip link
- [x] Language page at `/` (three visible links + the redirect script from `docs/PLAN.md` §5) and LanguageSwitch that keeps the current page
- [x] A 404 page per language
- [x] Sections: Hero (static CSS cube), Tickers (static), KineticText (static), SolutionsPicker (works, no animation), Process, Work, Facts, Services, BigWordmark, Contact (form UI only)
- [x] Case-study page template using MDX + `projects.ts`; privacy page
- [x] Content model + Zod schemas; current placeholder content moved in (from `docs/DESIGN.md`), marked `[PLACEHOLDER: …]` where it's not final
- [x] `WhatsAppButton` + `CallButton` with `source` tags (placeholder numbers in `site.ts`)
- [x] `lib/format.ts` (`-u-nu-latn`) and `lib/phone.ts` (digit normalising) with unit tests
- [x] Responsive at 390, 768, 1024 and 1440 px in `ckb`, `ar` and `en`
- [x] Copy brief (`docs/COPY-BRIEF.md`): every text slot, word limits per headline, tone. Owner sends it to the Kurdish and Arabic writers

**Gate:** a native Kurdish and a native Arabic reader approve the layout on a phone (wording comes later).

**Done when:** the preview matches the design at all four widths in all three languages, keyboard use works, and Lighthouse Accessibility is 100.

---

## Iteration 2: Motion (2–3 days) → `v0.3.0`

**Goal:** the page feels alive like the design, without ever hiding content.

- [x] CSS hero reveal (transform only, text opaque)
- [x] Intro curtain: CSS, desktop and first visit only; head script switch; 1.5 s CSS safety timeout; skippable
- [x] CSS cube animation + orbiting squares + grid floor + glow; mouse tilt through one CSS variable
- [x] Tickers, UPLINK stripes, card tilt, button glow ring (CSS)
- [x] "TAILORED · NOT TEMPLATED" slide and navbar scroll progress: CSS scroll-driven behind `@supports`
- [x] Interactive animations in CSS, triggered by small React components: picker switch, in-view reveals (`IntersectionObserver`), live order card (desktop only)
- [x] MotionPause button that stops every moving part; full reduced-motion versions
- [x] RTL: moving text and arrows go the right way in `ckb`/`ar`

**Done when:**
- the hero is readable with JavaScript turned off
- every effect works in Chrome, iPhone Safari and the Facebook/Instagram in-app browsers
- size-limit gate passes; Total Blocking Time warning stays under 200 ms where possible

---

## Iteration 3: Real content and case studies (3–5 days; copy written in parallel since Iteration 1) → `v0.4.0`

**Goal:** real proof replaces every placeholder.

- [ ] Final Kurdish, Arabic and English copy in `messages/` and `src/content/`
- [ ] Case studies: Jiyan Water Factory, the restaurant order system, and 1–3 more (the owner picks which GitHub projects were real client work)
- [ ] Screenshots cleaned of private data; `scripts/images.mjs` makes three sizes; alt text in three languages
- [ ] Picker: final wording per business type, linked to real projects where they exist
- [ ] CI check that fails on any `[PLACEHOLDER` text

**Gate:** written permission from each named client (otherwise shown anonymously, e.g. "A water factory in Slemani"). The owner approves the Kurdish copy and a second native reader approves the Arabic.

**Done when:** no placeholder text is left and both approvals are in.

---

## Iteration 4: Leads and tracking (2 days) → `v0.5.0`

**Goal:** every visitor can reach the owner, and we can see what works.

- [ ] Real WhatsApp and phone numbers; pre-written WhatsApp messages per source in three languages
- [ ] Floating WhatsApp button on phones after the hero
- [ ] `functions/api/contact.ts`: Zod validation after digit normalising, Turnstile `siteverify`, honeypot, reject `*.pages.dev` hosts, Resend email, Telegram alert, own security headers
- [ ] Form failure path: "Message us on WhatsApp instead", with the visitor's text in the link
- [ ] Umami events from `docs/PLAN.md` §7 and a UTM naming list in `docs/UTM.md`; Cloudflare Web Analytics on
- [ ] Free uptime monitor on `/` and `/api/contact`
- [ ] Privacy page final, naming Cloudflare, Resend, Telegram and Umami

**Done when:**
- a test form sent from a phone arrives by email and Telegram within a minute
- a forced failure shows the WhatsApp fallback
- every WhatsApp and call button opens the right chat or number

---

## Iteration 5: SEO, final checks and launch (3 days) → `v1.0.0`

**Goal:** a polished, findable, safe launch.

- [ ] Metadata, Open Graph share images per language, `sitemap.xml`, `robots.txt`, canonical URLs, hreflang (`ku`, `ar`, `en`, `x-default`)
- [ ] Structured data: `ProfessionalService` + `CreativeWork`
- [ ] `scripts/csp.mjs` per-page CSP; `public/_headers`; secrets only in Cloudflare
- [ ] `public/_redirects`: `www` and `*.pages.dev` → domain
- [ ] Manual test: real Android, real iPhone, Facebook and Instagram in-app browsers; WhatsApp link preview in each language
- [ ] Sitemap submitted to Google and Bing; Google Business Profile links to the site
- [ ] Every item in the launch checklist (`docs/PLAN.md` §11) ticked

**Gate:** the owner reads the whole site on his phone in all three languages and says go.

**Done when:** the site is live on the real domain and the first real lead test passes. Tag `v1.0.0`.

---

## Iteration 6: Growth (ongoing)

- [ ] Industry landing pages (`/ckb/solutions/<industry>`) for Google searches
- [ ] A new case study each time a project ships
- [ ] Monthly Umami review: which channels bring WhatsApp clicks and calls; adjust
- [ ] Optional, each with owner approval: WebGL cube for desktops (plain three.js), CMS, blog, background video from real footage
