# Uplink Studio website

Marketing site for Uplink Studio: tailored software, networks and cameras for businesses in Slemani, Erbil and Baghdad.

Languages: Kurdish Sorani (`ckb`, default), Arabic (`ar`) and English (`en`). Static files on Cloudflare Pages.

| Doc | What it is |
| --- | --- |
| [CLAUDE.md](CLAUDE.md) | Rules for the coding agent |
| [docs/PLAN.md](docs/PLAN.md) | Architecture and decisions |
| [docs/ITERATIONS.md](docs/ITERATIONS.md) | Build order and checklists |
| [docs/DESIGN.md](docs/DESIGN.md) | The approved design |
| [docs/BRAND.md](docs/BRAND.md) | Business context |
| [docs/SPIKE.md](docs/SPIKE.md) | Spike results (why there is no animation library) |

## Run

Needs Node 24 and pnpm.

```sh
pnpm install
pnpm dev          # http://localhost:3000/ckb
```

## Build and preview

```sh
pnpm build        # static site in out/ (adds a CSP meta tag to every page)
pnpm start        # serves out/ at http://localhost:4173, like Cloudflare Pages
```

## Checks (CI runs all of them on every pull request)

```sh
pnpm lint         # ESLint (incl. no left/right styles) + Prettier
pnpm typecheck
pnpm test         # Vitest: formatting, translations, CSS
pnpm e2e          # Playwright: Chrome + WebKit, phone + desktop, 3 languages (run after build)
pnpm size         # first-load JS per page, max 150 kB gzipped (after build)
pnpm lhci         # Lighthouse, median of 3 (after build)
pnpm format       # fix formatting
```

## Add a translation

Interface words live in `messages/ckb.json`, `messages/ar.json` and `messages/en.json`.

1. Add the key to all three files, same path in each. Kurdish first.
2. Use it in a server component: `const t = useTranslations("Section"); t("key")`.
3. Client components don't load translations. Pass the strings in as props from the server.
4. `pnpm test` fails if a key is missing in any language.

Numbers and dates: always use `src/lib/format.ts`, so every language shows 0–9.

## Add a project (case study)

From Iteration 1:

1. Add an entry to `src/content/projects.ts` (slug in English, text in all three languages).
2. Add `src/content/work/<slug>.ckb.mdx`, `.ar.mdx` and `.en.mdx`.
3. Put screenshots in `public/img/work/<slug>/` and run `node scripts/images.mjs`.
4. Set `permission: "named"` only with the client's written OK; otherwise `"anonymous"`.

## Secrets

`.env.example` lists the names. Values live only in Cloudflare Pages environment variables.
