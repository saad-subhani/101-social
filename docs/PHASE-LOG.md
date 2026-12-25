# Phase log — 101 Social

Only completed phases are marked done below. All command results and browser checks are from the date and environment stated. The owner-approved 10-phase sequence takes precedence over the 8-phase table in `SYSTEM-PROMPT.md`; Phase 1 and Phase 2 scopes were approved before implementation. Phase 2 is awaiting owner review before Phase 3.

## Phase 1 — Foundation scaffold, tokens, route matrix and evidence

- **Status:** Complete — reviewed and approved by owner; Phase 2 followed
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

## Phase 2 — Visual style frame, typography, responsive shell and media audit

- **Status:** Complete — awaiting owner review before Phase 3
- **Date:** 26 December 2026
- **Environment:** Windows, Node.js 26.1.0, npm 11.13.0, Git 2.54.0, Chromium (Playwright 1.66.1), Next.js 16.5.3 production server
- **Scope approved:** Owner approved Phase 2: full visual style frame, self-hosted typography, responsive layout shell (header/menus/footer), media audit and consent approach. No final homepage, inner page content, forms or production media were built.

### Scope delivered
- Replaced the Phase 1 `/` foundation preview with an original editorial **visual style frame** at `/` in the `(site)` route group, under root `noindex, nofollow` metadata. It is a working design preview, not the final homepage.
- Added the shared responsive shell: skip link, sticky/compact `SiteHeader`, accessible desktop Services mega-menu and Contact disclosure, modal mobile drawer, active-route styling, `main#main-content` and config-driven `SiteFooter`.
- Resolved all 18 proposed non-root navigation routes to honest `noindex` holding pages using shared `RouteHoldingPage` and typed `route-previews.ts` copy. All links stay internal and return 200; no forms or data collection exist.
- Self-hosted **Manrope** (headings, variable 200–800) and **Inter** (body, variable 100–900), Latin normal WOFF2, from Fontsource 5.3.2 under SIL OFL 1.1 with licenses, hashes and provenance under `public/media/fonts/`; loaded with `next/font/local`.
- Implemented original CSS/SVG `MediaFrame` placeholders labelled “Media pending”; no `<img>`, `<video>`, `<iframe>`, play button, borrowed or fake work is rendered. Added `scripts/audit-media.mjs` (`npm run audit:media`), updated the manifest for the two fonts and generated `docs/MEDIA-AUDIT.md`.
- Added CSS tokens + `Reveal` (`IntersectionObserver`, one-shot, visible without JS/reduced motion, delay cap 280ms) with no motion library.
- Documented the consent approach: **no analytics, cookies, third-party embeds or tracking → no consent banner**. Any later tracking requires owner decision first.
- Rewrote Playwright coverage to 19 tests across `style-frame`, `shell`, `holding-pages` and `site-config` specs; added `scripts/capture-phase-2.mjs`, refreshed 8 screenshots and created root `change.md`.
- Refreshed `README.md`, `docs/README.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN-SYSTEM.md`, `docs/ASSETS.md`, `docs/QA.md`, `docs/ROUTE-MATRIX.md`, `docs/ANIMATIONS.md`, `docs/SEO.md`, `docs/NOTES.md`, `docs/REMAINING_ISSUES.md`, `public/media/README.md` and `docs/asset-manifest.json`.

### Implemented files (actual)
```text
src/app/
  layout.tsx                 local manrope/inter fonts via next/font/local; noindex metadata
  globals.css                Phase 2 tokens, font stacks, header heights, focus/reduced-motion
  not-found.tsx              Phase 2 404 UI with link back to /
  error.tsx                  client error boundary with reset action
  status.module.css          shared 404/error styles
  icon.svg                   provisional original geometric favicon
  (site)/
    layout.tsx + .module.css skip link, SiteHeader, main#main-content, SiteFooter
    page.tsx + .module.css   Phase 2 visual style frame (not final homepage)
    services/ + 8 service pages + 3 platform pages + work/about/insights/contact/creators/press pages
src/components/
  brand/Wordmark/            text wordmark + citrus square signal (provisional)
  media/MediaFrame/          CSS/SVG "Media pending" placeholders
  motion/Reveal/             one-shot IntersectionObserver reveal
  routes/RouteHoldingPage/   shared holding-page UI
  shell/SiteHeader/          client menus, mobile drawer, sticky compact state
  shell/SiteFooter/          config-driven footer
  ui/{ButtonLink,Icons}      original button link and inline SVG icons
src/config/{navigation,route-previews}.ts
src/lib/cx.ts
public/media/fonts/{manrope.woff2,inter.woff2,OFL-Manrope.txt,OFL-Inter.txt,README.md}
scripts/{audit-media,capture-phase-2}.mjs
tests/{style-frame,shell,holding-pages,site-config}.spec.ts
```
Deleted Phase 1 files: `src/app/page.tsx`, `src/app/page.module.css`, `tests/foundation.spec.ts`, `public/media/fonts/.gitkeep`.

### Routes produced by the production build
| Route | Type | Phase 2 behaviour |
|---|---|---|
| `/` | Static prerender | 200; original visual style frame, `noindex, nofollow`; not final homepage |
| 18 holding routes | Static prerenders | 200; `noindex`, one visible H1, internal-only links, no forms. Routes: `/services`, `/services/{influencer-campaigns,creator-sourcing,content-production,paid-social,ambassadors-affiliates,events-activations,process,measurement}`, `/platforms/{instagram,tiktok,youtube}`, `/work`, `/about`, `/insights`, `/contact`, `/creators`, `/press` |
| `/_not-found` | Next.js internal | 404 UI for unknown paths; `noindex`, accessible heading and link back to `/` |
| `/icon.svg` | Static asset | 200; provisional original geometric favicon, not approved brand media |

Next.js reported 22/22 static pages generated; its route list contains `/`, the 18 holding routes, `/_not-found` and `/icon.svg`. No API routes, forms, sitemap, robots file, Open Graph images, schema, `/news`, `/privacy`, `/terms`, `/work/[slug]` or `/insights/[slug]` exist.

### Commands executed and actual results
| Command | Result |
|---|---|
| `npm run lint` | Exit 0; no findings (re-run after font constant rename, clean) |
| `npm run typecheck` | Exit 0; no findings |
| `npm run audit:media` | Exit 0; `37 slots / downloaded: 2 / pending_approval: 35 / errors: 0, warnings: 0`; report written to `docs/MEDIA-AUDIT.md` |
| `npm run test:e2e` | Exit 0; `next build` succeeded with Next.js 16.5.3 (Turbopack): compiled in 2.7s, TypeScript 8.1s, 22/22 static pages generated in 1953ms; Playwright Chromium **19 passed (37.6s)** |
| `npm run start -- --hostname 127.0.0.1 --port 3100` then `npm run capture:phase-2` | Capture printed `404 status: 404` and `Captured Phase 2 screenshots in docs\screenshots\phase-2`; no browser console/page errors; production server stopped afterward |

**Failure found and fixed during Phase 2 verification:** the first full e2e run reported 18 passed / 1 failed. `style-frame.spec.ts` expected the computed heading family to contain `manrope`, but Next 16 generated the CSS family from the JavaScript const name (`headingfont`). Renamed the local font consts from `headingFont`/`bodyFont` to `manrope`/`inter` in `src/app/layout.tsx`; rerun passed all 19 tests. First screenshot review also led to fixes for wordmark spacing, status-page brand/eyebrow layout and drawer screenshot capture timing before refreshed captures.

### Playwright coverage (19 passing tests)
- `tests/style-frame.spec.ts` — 5 tests: style-frame tokens/content/media placeholders/`noindex`/no forms/no external requests; self-hosted Manrope + Inter with no remote font requests; key WCAG AA contrast pairs; Reveal behaviour with JS, no JS and reduced motion; no horizontal overflow at 320, 360, 390, 480, 768, 1024, 1280, 1440, 1920px.
- `tests/shell.spec.ts` — 6 tests: desktop Services/Contact menus open and close via Escape/outside/route change/focus leaving, with focus restored; sticky header compacts on scroll and marks active route; mobile drawer focus trap, scroll lock, Escape/Close/backdrop close and focus restoration; tablet backdrop close and navigation; footer approved links only with no placeholder links; skip link is first tab stop and jumps to `#main-content`.
- `tests/holding-pages.spec.ts` — 6 tests: navigation config covers exactly `/` + 18 reserved routes; all 19 hrefs return 200 with `noindex`, one visible H1, no forms and only internal links; holding page status and back link; inquiry holding pages collect nothing; representative holding pages do not overflow at 320/768px; unknown route returns real HTTP 404 with `noindex` and working way back.
- `tests/site-config.spec.ts` — 2 tests: unfilled business details stay pending and never become links; configured values are detected while blank/bracketed values are rejected.

### Screenshots and manual checks
All screenshots are the project's own Phase 2 build, captured from the production server on `http://127.0.0.1:3100` and stored under `docs/screenshots/phase-2/`:

| File | Viewport | Dimensions |
|---|---|---|
| `style-frame-desktop-top.png` | 1440×900 | 1440×900 |
| `style-frame-desktop-full.png` | 1440×900 | 1440×6392 |
| `style-frame-mobile-top.png` | 390×844 | 390×844 |
| `style-frame-mobile-full.png` | 390×844 | 390×8705 |
| `services-menu-open.png` | 1440×900 | 1440×900 |
| `holding-page-desktop.png` | 1440×900 | 1440×900 |
| `not-found-desktop.png` | 1440×900 | 1440×900 |
| `mobile-drawer-open.png` | 390×844 | 390×844 |

- Refreshed desktop/mobile style frame, desktop Services mega-menu, mobile drawer, service holding page and 404 captures were visually reviewed after the fixes; wordmark spacing, 404 brand/eyebrow layout and drawer animation settle are correct.
- Playwright computed contrast pairs: ink/paper 14.96:1, ink/accent 14.03:1, muted/paper 6.13:1, paper/ink 14.96:1, dark-muted/ink 9.83:1, error/paper 6.88:1 (all >= 4.5:1).
- No horizontal overflow in Chromium at tested widths; no external requests, remote fonts, console errors or page errors on `/` or linked routes.
- **Not yet run:** Firefox, WebKit, automated axe, real 200% browser zoom, screen-reader smoke, real-device testing, Lighthouse/performance measurements, full-site responsive QA with real media/content, form/API tests. No unverified claim is made for these.

### Media
- **Manifest slots:** 37 total. **Downloaded fonts:** 2. **Pending approval:** 35. **Approved photography/video/logo/proof media:** 0. **Audit errors/warnings:** 0/0.
- Downloaded fonts (open-source, SIL OFL 1.1, not photography/video/logos):
  - `heading-font`: `public/media/fonts/manrope.woff2` — 24,532 bytes, SHA-256 `8c2def024c1bf31aacf3624ae3c4d701269b4ec3dc765c04830839f0d36b2d9e`, `@fontsource-variable/manrope@5.3.2`, source HTTP 200.
  - `body-font`: `public/media/fonts/inter.woff2` — 48,368 bytes, SHA-256 `7607354f1c7c3affaa83d5efbc70b35528d5f4a9d2976f5537c21a5ffc9caa90`, `@fontsource-variable/inter@5.3.2`, source HTTP 200.
- `public/media/` contains `README.md`, eight category folders with `.gitkeep`, and `fonts/` with the two WOFF2 files, OFL license texts and README. No unmanifested media files. `docs/MEDIA-AUDIT.md` was generated from the manifest.
- All 35 non-font slots (brand logo, hero/about/work/services/insights images, videos, partner logos, testimonial avatars, awards, press kit, OG image) remain `pending_approval`; style frame placeholders are original CSS/SVG labelled “Media pending”. No reference-site asset or fake client/creator content was used.

### Consent approach
- No analytics, cookies, third-party embeds, advertising pixels or tracking exist in Phase 2, so no consent banner, preference centre or cookie policy UI was implemented.
- Adding any of these later requires an owner decision on tools, legal basis/jurisdiction and consent UX (`change.md` D-06); no consent was silently assumed.

### Open issues and decisions carried forward
- Owner review/sign-off of Phase 2 working defaults: palette, Manrope/Inter, wordmark/signal + provisional favicon, shell/layout, motion and draft copy.
- Unresolved owner decisions (full list with IDs in root `change.md`): role/placement of “101digital”; confirmed services/platforms and launch route set; media source model, releases, permissions and budgets; real legal/contact/domain/team/location details; privacy/terms/consent/analytics; form provider, recipient, spam protection and privacy wording; verified work/trust/team data; browser/axe/zoom/device/performance QA scope; ESLint 9 deprecation/upgrade path; deployment plan.
- 35 media/proof slots blocked on approvals and releases; no production media or form transport exists.
- The holding-page Playwright assertions deliberately expect holding labels/no forms and must be updated as real pages and forms arrive.
- No sitemap, robots file, canonicals, Open Graph images, schema or indexing; all responses stay `noindex, nofollow`.
- ESLint 9.39.5 remains clean for the peer tree but prints a deprecation notice.

### Next step (await approval)
Phase 3: original homepage — replace the `noindex` style frame at `/` with approved homepage modules, responsive behaviour, honest media states and verified motion, using docs/HOMEPAGE.md as the starting specification. Do not begin Phase 3 until the owner explicitly approves Phase 2 and reviews `change.md`.

---

## Later phases
Not started (Phase 3 onward). Add one entry per approved phase using the same structure and actual evidence only.
