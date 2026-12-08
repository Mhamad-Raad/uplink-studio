# Spike results (Iteration 0)

Branch `spike/i0-risks`, 2026-12-08. Next.js 16.5.1, React 19.3, next-intl 4.16, Motion 15.0.
Tested with Playwright on Chromium (desktop) and WebKit (iPhone 15) against the built `out/` folder.

| # | Check | Result |
| --- | --- | --- |
| 1 | Static export writes `/ckb`, `/ar`, `/en` with the right `lang` and `dir` | **Pass** |
| 2 | `ckb` dates and plurals with 0–9 digits | **Pass**, after a fix (below) |
| 3 | First-load JS with next-intl + Motion under 150 KB gzipped | **Fail: 152–164 KB.** Pass at 135 KB without Motion |
| 4 | Per-page CSP meta with script hashes works with Turnstile | **Pass** |
| 5 | Every Sorani letter renders in Vazirmatn | **Pass**: ڕ ڵ ە ۆ ێ and the rest, all glyphs from Vazirmatn |

## 1. Static export
- `out/ckb.html` → `<html lang="ckb" dir="rtl">`, `ar` → `rtl`, `en` → `ltr`. `/` is its own root layout (route group `(select)`).
- Next.js 16 needs `cacheComponents` and `partialPrefetching` **off** with `output: 'export'`.
- next-intl reads the locale through `next/root-params`; no `setRequestLocale` needed.
- Only one `404.html` is emitted. Per-language 404 pages are left to Iteration 1.

## 2. Digits
- `Intl` gives `ckb` Arabic-Indic digits by default (`١٬٢٣٤`); `ckb-u-nu-latn` gives `1,234`.
- `src/lib/format.ts` handles dates and numbers. But `#` inside ICU plurals ignored it and still showed `٥ پڕۆژە`.
- **Fix:** `i18n/request.ts` returns `locale: "<locale>-u-nu-latn"` to next-intl. All messages now show 0–9.
- Caveat: `useLocale()` then returns `ckb-u-nu-latn`. Use the route param for URLs, never `useLocale()`.
- Plurals: `ckb` one/other and `ar` zero/one/two/few/many/other all correct.

## 3. JavaScript size (gzipped, `noModule` polyfill excluded)

| Page / setup | First-load JS |
| --- | --- |
| `/` empty page (Next.js + React only) | **133 KB** |
| Home, next-intl client provider + Motion `LazyMotion` (sync `domAnimation`) | 181 KB |
| Same, Motion features loaded async | 164 KB |
| Same, no next-intl in the browser (server passes strings as props) | 152 KB |
| No next-intl in the browser, **no Motion** (CSS animation) | **135 KB** |

- Next.js 16 alone uses 133 KB of the 150 KB budget (webpack build is the same, 131 KB).
- next-intl in the browser costs ~12 KB, Motion ~17–36 KB.
- The spike has one tiny client component. The real site adds the navbar menu, form, pause button and reveals, so with Motion it would land around 165–175 KB.

**Decided technically (no plan change needed):** client components get translated strings as props from the server. No next-intl runtime in the browser. This is stricter than "own messages only".

**Needs the owner (stack change):** see "Proposal" below.

## 4. CSP + Turnstile
- `scripts/csp.mjs` adds a `<meta http-equiv="Content-Security-Policy">` to every HTML file with the sha256 of each inline script, plus `challenges.cloudflare.com` for script, connect and frame.
- With Turnstile's test key the widget passes, a token is set, the page hydrates, and there are no CSP errors in Chromium or WebKit.
- **Rule found:** don't use `next/script` for inline code (it injects scripts at runtime, which the CSP blocks). Write inline scripts as plain `<script>` tags in server components so they're in the HTML and get hashed.
- `frame-ancestors` can't go in a meta tag; it goes in `public/_headers` as planned.

## 5. Sorani letters
- Chrome DevTools font check on the letter line: 100% of glyphs from `Vazirmatn` (Google Fonts `arabic` subset, self-hosted by `next/font`), no fallback font.
- Visual check in WebKit (iPhone): ڕ ڵ ە ۆ ێ ڤ ژ چ پ گ all render correctly.

## Proposal (needs the owner's OK)

**Drop Motion; do the three Motion parts in CSS + a few lines of React.**
- Picker switch: CSS keyframe on the new panel (already working in the spike).
- In-view reveals: one small `IntersectionObserver` component, content visible without JS.
- Live order card: React state + timer, CSS transitions.
- Result: ~135 KB + our own code, so the 150 KB gate stays. One dependency fewer.

Alternative: keep Motion and raise the budget to 180 KB. Not recommended: the budget exists to keep cheap phones fast.
