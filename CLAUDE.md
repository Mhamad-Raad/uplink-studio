# Uplink Studio website: instructions for Claude Code

## What this project is

The marketing website for **Uplink Studio**, the software and network/CCTV business of Mhamad Raad in Sulaymaniyah (Slemani) and Erbil, Iraq.

**The only goal is leads.** Visitors should trust us and then message on WhatsApp, call, or send the contact form. Judge every decision by that.

Read these before doing anything:

| File | What it holds |
| --- | --- |
| `docs/PLAN.md` | Architecture, stack, decisions and reasons, quality targets, workflow |
| `docs/ITERATIONS.md` | What to build, in order, with checklists, gates and "Done when" |
| `docs/DESIGN.md` | The approved design: brand tokens, every section, motion, responsive rules |
| `docs/design/home.dc.html` | The approved design file itself, for reference only (see `docs/DESIGN.md`) |
| `docs/BRAND.md` | Business context: services, clients, market, tone |

Full plan online (the source of truth if anything here is unclear): https://claude.ai/artifact/TjRNDqoXmJTbtELhEAJZt1
Design canvas online: https://claude.ai/artifact/NhERouqTR2KngSBXJFPPbY

## How to work

- **One iteration at a time, in order (0 → 6).** Never start the next one until every "Done when" item of the current one is true, and its gate (if any) has passed.
- **Gates need the owner's explicit OK in chat.** Stop at each gate, say what's ready and how to check it, and wait.
- **At the start of every session:**
  1. Read `docs/ITERATIONS.md`.
  2. Run `git status`, `git log --oneline -10` and `gh pr list`.
  3. Say in one or two lines which iteration and task is next.
- **Plan before coding** anything bigger than a small fix.
- **Talk to the owner in short, plain sentences.** He prefers little text and no jargon.
- **If the plan turns out to be wrong** (for example, a spike check fails), stop. Explain it in two or three lines, propose the change, and update `docs/PLAN.md` only after he agrees.
- **Tick finished tasks** in `docs/ITERATIONS.md` in the same pull request that finishes them.
- **Ask the owner only when the decision is his:** domain, copy wording, client names and permissions, phone numbers, gates. Decide everything technical yourself, following the plan.

## Git rules

- **`main` is always what is live.** Changes reach it only through pull requests with green CI. Turn on branch protection as soon as CI exists (Iteration 0).
- **One branch per task:**
  - `feat/i<N>-<short-name>` for features, e.g. `feat/i1-navbar`
  - `fix/i<N>-<short-name>` for fixes, e.g. `fix/i1-rtl-menu`
  - `chore/…` and `docs/…` for the rest
- **Commits:** small, Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `test:`, `refactor:`), imperative mood.
- **Milestones and issues:** one GitHub milestone per iteration (e.g. "Iteration 1: Static site, RTL first"), and one issue per checklist task in that iteration, created at its start with `gh`.
- **Pull request body:**
  - what changed and why
  - how it was tested (languages, widths)
  - screenshots for UI changes
  - `Closes #<issue>`
- **Merging:** squash merge, then delete the branch.
- **End of each iteration:**
  - tag `v0.<N>.0` and publish a GitHub release with three to five plain-language bullet points
  - launch is `v1.0.0`
- **Never:**
  - force-push `main`
  - commit secrets (`.env*`, API keys, tokens)
  - commit client permission messages or private client data
- Use the `gh` CLI for issues, milestones, pull requests and releases.

### First-time setup (part of Iteration 0)

This folder is not a git repository yet. The GitHub repository already exists and is empty: `https://github.com/Mhamad-Raad/uplink-studio`.

1. `git init`, then a first commit containing `CLAUDE.md`, `docs/` and a short `README.md`.
2. `git branch -M main`, then `git remote add origin https://github.com/Mhamad-Raad/uplink-studio.git`, then `git push -u origin main`.
3. From then on, all work goes through branches and pull requests.

## Stack (fixed; ask the owner before changing any of it)

| Part | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript strict |
| Rendering | Static export (`output: 'export'`): plain files, no server |
| Styling | Tailwind CSS + CSS variables from `docs/DESIGN.md` |
| Languages | next-intl, locales `ckb` (default), `ar`, `en` |
| Animation | CSS only (keyframes, transitions, scroll-driven), plus small React state or `IntersectionObserver` where needed. No animation library (spike: Motion pushed JS over 150 KB) |
| 3D | CSS 3D cube only in v1. No WebGL, three.js or React Three Fiber until Iteration 6 |
| Content | `src/content/*.ts` + MDX per language, validated with Zod |
| Contact | WhatsApp + `tel:` links; form → Cloudflare Pages Function → Resend email + Telegram alert |
| Spam | Cloudflare Turnstile (verified server-side) + honeypot + host check |
| Hosting | Cloudflare Pages (free plan), previews per pull request |
| Analytics | Umami Cloud (free) + Cloudflare Web Analytics |
| Tooling | pnpm, Node 24, ESLint, Prettier, Vitest, Playwright, size-limit, Lighthouse CI |

## Rules that are easy to get wrong

1. **Locale codes.**
   - Use `ckb` for Kurdish Sorani everywhere in code, URLs (`/ckb`) and `<html lang>`.
   - **Never `ku`** in code: browsers read it as Kurmanji in Latin letters.
   - The one exception is `hreflang`: Sorani pages use `hreflang="ku"`, because Google accepts only two-letter codes.
2. **Right-to-left first.**
   - Kurdish is the development default.
   - Use logical CSS only (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `margin-inline-*`). No `left`/`right` in styles; a lint rule enforces this.
   - Check every UI change in `ckb` first.
3. **Digits.**
   - All number and date formatting goes through `src/lib/format.ts`, which adds `-u-nu-latn`, so Kurdish and Arabic show 0–9.
   - Phone input converts Arabic-Indic (٠–٩) and Persian (۰–۹) digits, spaces and dashes before validating.
   - The phone field is `dir="ltr"` and `inputmode="tel"`.
4. **Hero without JavaScript.**
   - The hero text is in the HTML, opaque from the start. Its reveal animates `transform` only, in CSS.
   - The intro curtain is CSS, desktop only, and first visit only. A head script switches it off on repeat visits, phones, Save-Data, reduced motion and case-study pages, and a CSS timeout removes it after 1.5 s no matter what.
5. **Motion.**
   - CSS keyframes and CSS scroll-driven animations (behind `@supports`) for anything that can be CSS.
   - No animation library. The picker switch, in-view reveals and live order card use CSS animations driven by a few lines of React state or an `IntersectionObserver`.
   - Inline scripts are plain `<script>` tags in server components, never `next/script` (the CSP hashes only what is in the HTML).
6. **Pause and reduced motion.**
   - Every moving part respects `prefers-reduced-motion`.
   - Every moving part also stops with the visible global pause button (WCAG 2.2.2).
7. **Client JavaScript is minimal.**
   - Server components by default.
   - Client components get translated strings as props from the server. No next-intl runtime in the browser (`NextIntlClientProvider` is not used).
   - URLs use the route `locale` param, never `useLocale()` (it returns `ckb-u-nu-latn`).
8. **Static export limits.**
   - No middleware or Proxy, no `next/image` resizing (use `scripts/images.mjs` + `ResponsiveImage`), no server redirects.
   - One 404 per language (`/ckb/404.html`, etc.).
   - CSP is a per-page meta tag written by `scripts/csp.mjs` after the build.
9. **No hard-coded copy.**
   - Interface words go in `messages/<locale>.json`.
   - Content goes in `src/content` and MDX.
   - Placeholders look like `[PLACEHOLDER: what goes here]`. From Iteration 3, CI fails if any remain.
10. **Secrets** live only in Cloudflare environment variables. `.env.example` lists the names with no values.
11. **No new dependencies** beyond the stack without asking. Prefer the platform.

## Quality gates (CI must enforce these)

| Gate | Limit |
| --- | --- |
| First-load JavaScript per page | under 150 KB gzipped (size-limit) |
| Total Blocking Time (lab) | under 200 ms (warning only, not a blocker) |
| Largest Contentful Paint (lab, median of 3, mobile) | under 2.5 s |
| Cumulative Layout Shift | under 0.1 |
| Each image | under 150 KB |
| Accessibility | Lighthouse 100, keyboard usable, contrast 4.5:1 |

Total Blocking Time and the Lighthouse scores for Performance, Best Practices and SEO are advisory (warnings), not blockers.

## Commands (create them in Iteration 0, keep them working)

```
pnpm dev         # local dev server (Kurdish by default)
pnpm build       # static export + image + CSP scripts → out/
pnpm lint        # ESLint + Prettier check
pnpm typecheck   # tsc --noEmit
pnpm test        # Vitest (unit, content, translations, formatting)
pnpm e2e         # Playwright (Chrome + WebKit, phone + desktop, 3 languages)
pnpm size        # size-limit
pnpm lhci        # Lighthouse CI, median of 3
```

## Definition of done for every pull request

- CI green.
- Checked in `ckb`, `ar` and `en`, at 390 px and 1440 px.
- Keyboard works; reduced motion works; nothing moves without the pause button stopping it.
- Screenshots in the pull request for any UI change.
- Related checklist item ticked in `docs/ITERATIONS.md`.

## The owner

Mhamad Raad (GitHub `Mhamad-Raad`). Keep messages short and simple. He approves the gates, the copy, client names, the domain and anything that costs money.
