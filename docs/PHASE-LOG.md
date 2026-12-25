# Phase log — 101 Social

Only completed phases are marked done below. All command results and browser checks are from the date and environment stated. The owner-approved 10-phase sequence takes precedence over the 8-phase table in `SYSTEM-PROMPT.md`; Phase 1 scope was approved before implementation.

## Phase 1 — Foundation scaffold, tokens, route matrix and evidence

- **Status:** Complete — awaiting owner review before Phase 2
- **Date:** 25 December 2026
- **Environment:** Windows, Node.js 26.1.0, npm 11.13.0, Git 2.54.0, Chromium (Playwright 1.66.1)

### Scope delivered
- Read every file in `docs/` and inspected the public reference in headless Chromium on 25 December 2026. Findings are recorded in `INSPECTION.md`; no reference source code, CSS, class names, media or copy were imported.
- Initialised Git on `main` with npm and pinned dependencies in `package.json` / `package-lock.json`.
- Added the App Router foundation, strict TypeScript, global CSS variables, CSS Modules, placeholder configuration, content types, empty trust collections, local media directory skeleton and Playwright tests.
- Created `ROUTE-MATRIX.md` and updated `INSPECTION.md`, `NOTES.md`, `REMAINING_ISSUES.md`, `README.md` and `ARCHITECTURE.md`.
- `/` is a temporary, `noindex, nofollow` **foundation preview**, not the public homepage or visual style frame.

### Pinned dependencies
| Package | Version | Note |
|---|---|---|
| `next` | 16.5.3 | App Router, Turbopack build; Node requirement `>=20.9.0` |
| `react`, `react-dom` | 19.3.1 | Matches Next peer range |
| `typescript` | 6.0.3 | `eslint-config-next@16.5.3` declares `<6.1.0`; TypeScript 7 is not used |
| `eslint` | 9.39.5 | Chosen for a clean peer tree with `eslint-config-next@16.5.3`; see open issue below |
| `eslint-config-next` | 16.5.3 | Flat config via `eslint.config.mjs` |
| `@playwright/test` | 1.66.1 | Chromium project for Phase 1 |
| `@types/node` | 26.6.12 | Dev types |
| `@types/react` | 19.3.4 | Dev types |
| `@types/react-dom` | 19.3.0 | Dev types |

### Implemented files
```text
src/
  app/
    error.tsx
    globals.css
    icon.svg                 provisional geometric 1-0-1 favicon
    layout.tsx               global noindex metadata, lang="en"
    not-found.tsx            404 UI with link back to /
    page.tsx                 temporary foundation preview
    page.module.css
    status.module.css
  config/site.ts             exact placeholder object + guards
  content/trust.ts           testimonials/partners/awards all []
  types/content.ts           typed content model
public/media/
  README.md
  {brand,home,work,services,about,insights,videos,fonts,placeholders}/.gitkeep
tests/
  foundation.spec.ts
  site-config.spec.ts
```

Root scaffold: `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `playwright.config.ts`, `.gitignore`, `.env.example`, `README.md`.

### Routes produced by the production build
| Route | Type | Phase 1 behaviour |
|---|---|---|
| `/` | Static prerender | 200; foundation preview, `noindex` |
| `/_not-found` | Next.js internal | 404 for unknown paths; real 404 status and accessible recovery link |
| `/icon.svg` | Static asset | 200; provisional geometric favicon, not an approved brand asset |

All planned public routes in `ROUTE-MATRIX.md` are intentionally not built and currently resolve to the 404 UI.

### Commands executed and actual results
| Command | Result |
|---|---|
| `npm install --no-audit --no-fund` | Installed the pinned tree and created the lockfile |
| `npm install --save-dev --save-exact eslint@9.39.5 --no-audit --no-fund` | Resolved peer issues from ESLint 10; added 30, removed 10, changed 11 packages; npm prints a deprecation notice for ESLint 9.39.5 |
| `npm ls --all --parseable` | Exit 0; no invalid or missing peer dependencies reported |
| `npm run lint` | Exit 0; no findings |
| `npm run typecheck` | Exit 0; no findings |
| `npm run test:e2e` | Production build succeeded; **5 passed (7.2s)** |
| `npx playwright install chromium` | Installed Playwright Chromium 1260 (Chrome for Testing 161.0.8219.4); required by `@playwright/test@1.66.1` |

Production build summary from `npm run test:e2e`: Next.js 16.5.3 (Turbopack), compiled successfully, TypeScript finished, 4/4 static pages generated, routes `/`, `/_not-found`, `/icon.svg`.

### Playwright coverage (5 passing tests)
- `/` returns 200, has one visible H1, shows `101 Social` and `Phase 1 · Foundation preview`, and emits `robots` containing `noindex`.
- Computed `--ink` is `#17231F`, `--accent` is `#DDFC67`, `--font-heading` starts with `Manrope`; the palette section contains 8 swatches.
- Placeholder rows show “Pending owner input”; no `mailto:`, `tel:`, `wa.me` or external `http` anchors exist; no console or page errors.
- No horizontal overflow at 320, 360, 390, 480, 768, 1024, 1280, 1440 and 1920 px.
- Unknown path returns HTTP 404, `noindex`, an H1, and a working link back to `/`.
- `getContactHref` returns `null` for email, phone and WhatsApp while placeholders remain; helper guards reject blank and bracketed values; `site.team` is empty and `site.logo` is `null`.

### Screenshots and manual checks
Screenshots are the project's own foundation preview and are stored under `docs/screenshots/phase-1/`:

| File | Viewport | Dimensions |
|---|---|---|
| `foundation-desktop-top.png` | 1440×900 | 1440×900 |
| `foundation-desktop-full.png` | 1440×900 | 1440×3601 |
| `foundation-mobile-top.png` | 390×844 | 390×844 |
| `foundation-mobile-full.png` | 390×844 | 390×5245 |
| `not-found-desktop.png` | 1440×900 | 1440×900 |

Ad hoc production-server checks on 25 December 2026:
- Preview at 1440 and 390 px: HTTP 200, no console errors, no page errors, no failed requests; `scrollWidth` equalled `clientWidth`.
- H1 computed size: `95.04px` at 1440 px; `44px` at 390 px.
- Extra captures at 768 px full page and 320 px top confirmed the tokens grid and wrapped header remain readable and overflow-free.
- 404 page returned HTTP 404.
- With `prefers-reduced-motion: reduce` emulated, the 404 action's computed `transitionDuration` was `1e-05s` (the global reduced-motion rule).
- Only Chromium was tested. Firefox/WebKit, axe automation, real 200% browser zoom, multi-browser and full-site QA remain later-phase QA work.

### Media
- **Approved: 0. Downloaded: 0. Placeholder/pending: 37 of 37 asset slots** in `docs/asset-manifest.json`, all `pending_approval`.
- `asset-manifest.json` was not modified; its statuses already matched reality.
- `public/media/` contains only the README and `.gitkeep` files in 9 empty category directories.
- Palette swatches, type specimens and `src/app/icon.svg` are original CSS/SVG authored for this preview; they are not production media or an owner-approved logo.

### Open issues and decisions carried forward
- ESLint 9.39.5 is the last clean fit for `eslint-config-next@16.5.3`: its bundled plugins declare ESLint `<=9`, while ESLint 10 causes invalid peer ranges. ESLint 9.39.5 is now marked deprecated; revisit when Next's config supports ESLint 10 (tracked in `REMAINING_ISSUES.md`).
- Owner questions still open: media model (owned vs approved licensed stock), actual service/platform offerings, final logo/palette/type approval, contact/legal details, and the role of “101digital” (see `NOTES.md`).
- Fonts remain system fallbacks; Manrope and Inter are proposals awaiting Phase 2 self-hosting.
- No motion library was added.

### Next step (await approval)
Phase 2: full visual style frame and asset preparation, including approval of palette, typography, logo direction and media approach. Do not begin Phase 2 without explicit owner approval.

---

## Later phases
Not started. Add one entry per approved phase using the same structure and actual evidence only.
