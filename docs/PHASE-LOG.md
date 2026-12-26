# Phase log — 101 Social

Only completed phases are marked done below. All command results and browser checks are from the date and environment stated. The owner-approved 10-phase sequence takes precedence over the 8-phase table in `SYSTEM-PROMPT.md`; Phase 1 and Phase 2 scopes were approved before implementation, Phase 3 was approved after Phase 2 review, Phase 4 followed the owner's “keep going” after the Phase 3 report, and Phase 5 followed the owner's “keep going” after the Phase 4 report. Phase 5 is complete and awaiting owner review; Phase 6 has not started.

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

- **Status:** Complete — approved by owner; Phase 3 followed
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

## Phase 3 — Original homepage, honest illustrative sections and review evidence

- **Status:** Complete — approved by owner; Phase 4 followed
- **Date:** 26 December 2026
- **Environment:** Windows, Node.js 26.1.0, npm 11.13.0, Git 2.54.0, Chromium (Playwright 1.66.1), Next.js 16.5.3 production server
- **Scope approved:** Owner approved proceeding to Phase 3 after reviewing Phase 2. Scope: replace the `noindex` style frame at `/` with the original homepage per `docs/HOMEPAGE.md`, honest media states, responsive behaviour and verified motion. No inner-page templates, forms, API routes or production media were built. All routes stay `noindex, nofollow`.

### Scope delivered
- Replaced the Phase 2 visual style frame at `/` with the original draft homepage in `src/app/(site)/page.tsx` + `page.module.css`, driven by a new typed draft content module `src/content/home.ts`.
- **Sections shipped:** preview strip (“Phase 3 · Homepage review”); hero with two `MediaFrame` placeholders; white “What we do” (3 pillars + proposed platform names as plain text links, no partner strip while approved partners are empty); paper “Selected work” staggered gallery with 3 clearly labelled illustrative concepts and no case links; ink process band (4 phases + `capabilities-strategy` placeholder); white service discovery (6 proposed service cards + pending-confirmation note); paper About (draft story, 3 beliefs, trust modules hidden while empty); omitted Insights section; closing CTA; existing shared footer. The `data-section` blocks are hero, what-we-do, selected-work, approach, services, about and closing-cta.
- **Honest illustrative work:** concepts are capability types (Product storytelling, Coordinated launch moments, Always-on creator series). Each is marked “Illustrative concept” and “Capability example only — not a client case.” and carries no client name, metric, result, quote or link. Pillar and service links point only to reserved internal holding routes.
- **Placeholders:** extended `MediaFrame` with a `wide` 3:2 ratio and used 6 placeholders on the homepage mapped to manifest slot ids `hero-portrait` (4:5), `hero-campaign` (16:9), `work-feature-01` (3:2), `work-feature-02` (4:5), `work-feature-03` (3:2) and `capabilities-strategy` (4:5). No `<img>`, `<video>`, `<iframe>`, canvas or play control is rendered.
- **Conditional trust/Insights:** testimonials, partners and awards only render when `src/content/trust.ts` contains `published` entries; all three arrays remain empty, so the modules are hidden. The Insights section is omitted while no published original articles exist. No code links to `/insights` from the homepage.
- **Metadata and status wording:** homepage title `Creator-led influencer marketing` (renders `Creator-led influencer marketing | 101 Social`), root default title `101 Social — Creator-led influencer marketing`, description updated; robots stay `noindex, nofollow`. Holding pages now show “Holding page · Phase 3”, “Back to the homepage” and “View the homepage”; footer/drawer notes, 404/error copy and the `/services/process` preview reference the Phase 3 homepage.
- **Tests/tooling:** deleted `tests/style-frame.spec.ts` and `scripts/capture-phase-2.mjs`; added `tests/homepage.spec.ts` (5 tests) and `scripts/capture-phase-3.mjs` (`capture:phase-3`); updated `tests/holding-pages.spec.ts` and `tests/shell.spec.ts`; replaced the Phase 2 capture script entry in `package.json`; refreshed `docs/MEDIA-AUDIT.md` and media README wording; added 10 Phase 3 screenshots under `docs/screenshots/phase-3/`.
- **Tablet polish:** after the first visual review, the process-band portrait placeholder was capped at `max-inline-size: 28rem` from `48rem` and reset to `none` at `64rem`; tests and captures were re-run on the final code.

### Implemented files (actual)
```text
src/app/
  layout.tsx                 root noindex metadata; draft homepage default title; local Manrope/Inter
  globals.css                token comment updated to Phase 3 usage; tokens unchanged
  not-found.tsx              404 copy and “Back to the homepage” link
  error.tsx                  error boundary copy and “Back to the homepage” link
  (site)/
    page.tsx                 Phase 3 original draft homepage (server component except Reveal islands)
    page.module.css          original homepage section/grid styles + tablet process-media cap
src/components/
  media/MediaFrame/          added `wide` (3:2) ratio; abstract CSS/SVG “Media pending” placeholders
  routes/RouteHoldingPage/   “Holding page · Phase 3”, homepage back/view links
  shell/SiteFooter/          Phase 3 preview note
  shell/SiteHeader/          Phase 3 drawer note
src/config/
  navigation.ts              comment updated for homepage + holding targets
  route-previews.ts          process preview copy references the homepage
src/content/home.ts          NEW: typed Phase 3 draft homepage copy, pillars, concepts, steps, services, beliefs
scripts/
  audit-media.mjs            report wording updated for Phase 3 homepage
  capture-phase-3.mjs        NEW: 10-shot production capture -> docs/screenshots/phase-3/
tests/
  homepage.spec.ts           NEW: 5 Phase 3 homepage tests (replaces style-frame.spec.ts)
  holding-pages.spec.ts      updated Phase 3 labels/homepage link/404 wording/unknown-route example
  shell.spec.ts              describe label only
  site-config.spec.ts        unchanged
public/media/
  README.md, fonts/README.md status wording updated to Phase 3
```
Deleted: `scripts/capture-phase-2.mjs`, `tests/style-frame.spec.ts`. No routes were added or removed.

### Routes produced by the production build
| Route | Type | Phase 3 behaviour |
|---|---|---|
| `/` | Static prerender | 200; original draft homepage, `noindex, nofollow`; 7 sections + preview strip; 6 media placeholders |
| 18 holding routes | Static prerenders | 200; `noindex`, “Holding page · Phase 3”, one visible H1, internal-only links, no forms. Routes: `/services`, `/services/{influencer-campaigns,creator-sourcing,content-production,paid-social,ambassadors-affiliates,events-activations,process,measurement}`, `/platforms/{instagram,tiktok,youtube}`, `/work`, `/about`, `/insights`, `/contact`, `/creators`, `/press` |
| `/_not-found` | Next.js internal | 404 UI for unknown paths; `noindex`, accessible heading, “Back to the homepage” link |
| `/icon.svg` | Static asset | 200; provisional original geometric favicon, not approved brand media |

Next.js reported 22/22 static pages generated with the same route list as Phase 2. No API routes, forms, sitemap, robots file, Open Graph images, schema, `/news`, `/privacy`, `/terms`, `/work/[slug]` or `/insights/[slug]` exist.

### Commands executed and actual results
| Command | Result |
|---|---|
| `npm run lint` | Exit 0; no findings |
| `npm run typecheck` | Exit 0; no findings |
| `npm run audit:media` | Exit 0; `37 slots / downloaded: 2 / pending_approval: 35 / errors: 0, warnings: 0`; report written to `docs/MEDIA-AUDIT.md` |
| `npm run test:e2e` (first full run) | Exit 0; Next.js 16.5.3 production build: compiled in 1259ms, TypeScript 7.6s, 22/22 static pages in 2.0s; Playwright Chromium **19 passed** |
| `npm run test:e2e` (final run after tablet polish) | Exit 0; compiled in 751ms, TypeScript 4.4s, 22/22 static pages in 1387ms; Playwright Chromium **19 passed (21.9s)** |
| `npm run start -- --hostname 127.0.0.1 --port 3100` then `npm run capture:phase-3` | Capture printed `404 status: 404` and `Captured Phase 3 screenshots in docs\screenshots\phase-3`; no browser console/page errors; production server stopped afterward |

### Playwright coverage (19 passing tests)
- `tests/homepage.spec.ts` — 5 tests: (1) honest homepage structure — HTTP 200, title `Creator-led influencer marketing | 101 Social`, `robots` noindex/nofollow, one H1 “Make culture your next campaign.”, preview-strip copy, all 7 `data-section` blocks and H2 headings, exact CSS token values, internal hero/closing/work/process/about CTA hrefs, 3 pillars with exact service routes, 3 illustrative concepts each marked “Illustrative concept” and “Capability example only” with zero links, no `/work/` case links, proposed platform panel with warning copy and 3 platform routes, 4 process steps, 6 service cards with exact routes, pending note, no Insights section, no approved testimonial/award/partner modules, no blockquote or `/insights` link in main, no fabricated proof words, exactly 6 `figure` placeholders containing “Media pending” with captions, no `img/video/iframe/canvas`, no play/watch buttons, no `mailto:`/`tel:`/`wa.me`/external links, no form controls, no “101digital” in body text, footer year `© 2026 101 Social` and approved footer links, no external requests, no console/page errors; (2) self-hosted Manrope + Inter with loaded font faces and no remote font requests; (3) key foreground/background pairs meet WCAG AA (≥4.5:1) across hero, header CTA, footer, dark process band, services, platform links, pending note and closing; (4) Reveal with JS (pending → visible, opacity 1), no-JS (static/visible) and reduced motion (static/visible, collapsed transition durations, `scroll-behavior: auto`); (5) no horizontal overflow at 320, 360, 390, 480, 768, 1024, 1280, 1440, 1920px with heading size > 40px and header height > 44px.
- `tests/shell.spec.ts` — 6 tests (unchanged behaviour): desktop Services/Contact menus open and close via Escape/outside/route change/focus leaving, with focus restored; sticky header compacts and marks active route; mobile drawer focus trap, scroll lock, Escape/Close/backdrop close and focus restoration; tablet backdrop close and navigation; footer approved links only with no placeholder links; skip link first tab stop jumping to `#main-content`.
- `tests/holding-pages.spec.ts` — 6 tests: navigation config covers exactly `/` + 18 reserved routes; all 19 hrefs return 200 with `noindex`, one visible H1, no forms and only internal links; holding page explains status with “Holding page · Phase 3”, “Back to the homepage” and updated process preview copy; inquiry holding pages collect nothing; representative holding pages do not overflow at 320/768px; unknown route `/phase-3-unknown-route` returns real HTTP 404 with `noindex`, homepage wording and working “Back to the homepage” link.
- `tests/site-config.spec.ts` — 2 tests (unchanged): unfilled business details stay pending and never become links; guard rejects blank/bracketed values and accepts configured values.

### Screenshots and manual checks
All screenshots are the project's own Phase 3 build, captured from the production server on `http://127.0.0.1:3100` and stored under `docs/screenshots/phase-3/`:

| File | Viewport | Dimensions |
|---|---|---|
| `home-desktop-top.png` | 1440×900 | 1440×900 |
| `home-desktop-full.png` | 1440×900 | 1440×8572 |
| `home-tablet-top.png` | 768×1024 | 768×1024 |
| `home-tablet-full.png` | 768×1024 | 768×8613 |
| `home-mobile-top.png` | 390×844 | 390×844 |
| `home-mobile-full.png` | 390×844 | 390×11447 |
| `services-menu-open.png` | 1440×900 | 1440×900 |
| `mobile-drawer-open.png` | 390×844 | 390×844 |
| `holding-page-desktop.png` | 1440×900 | 1440×900 |
| `not-found-desktop.png` | 1440×900 | 1440×900 |

- First capture had tablet full height 8931px; after capping the process placeholder at tablet widths the final recapture measured 8613px. Final desktop, tablet and mobile full pages plus hero tops, Services mega-menu, mobile drawer, holding page and 404 were visually reviewed via section crops.
- Automated checks confirmed no horizontal overflow across 9 widths, no external requests, no remote fonts and no browser console/page errors on `/`; the 404 route returned HTTP 404 in the capture run.
- **Not yet run:** Firefox, WebKit, automated axe, real 200% browser zoom, screen-reader smoke, real-device testing, Lighthouse/performance measurements, full-site responsive QA with real media/content, form/API tests. No unverified claim is made for these.

### Media
- **Manifest slots:** 37 total. **Downloaded fonts:** 2. **Pending approval:** 35. **Approved photography/video/logo/proof media:** 0. **Audit errors/warnings:** 0/0.
- The two downloaded files remain the open-source Manrope (`public/media/fonts/manrope.woff2`, 24,532 bytes, SHA-256 `8c2def024c1bf31aacf3624ae3c4d701269b4ec3dc765c04830839f0d36b2d9e`) and Inter (`public/media/fonts/inter.woff2`, 48,368 bytes, SHA-256 `7607354f1c7c3affaa83d5efbc70b35528d5f4a9d2976f5537c21a5ffc9caa90`) WOFF2 files under SIL OFL 1.1, with license texts beside them.
- Homepage placeholders are original CSS/SVG `MediaFrame` blocks labelled “Media pending” with captions, mapped to manifest ids `hero-portrait`, `hero-campaign`, `work-feature-01`, `work-feature-02`, `work-feature-03` and `capabilities-strategy`. No `<img>`, `<video>`, `<iframe>`, play control, client logo or fake work is rendered.
- All 35 non-font slots remain `pending_approval`; `public/media` was not changed beyond README wording. `docs/MEDIA-AUDIT.md` regenerated with the Phase 3 homepage wording.

### Open issues and decisions carried forward
- Owner review/sign-off of Phase 3 homepage copy and layout (D-09) and Phase 2 working defaults (palette, fonts, wordmark/favicon, shell, motion).
- 35 media/proof slots blocked on approvals and releases; trust modules hidden while empty; Insights section omitted pending original published articles.
- Unresolved owner decisions (full list with IDs in root `change.md`): role/placement of “101digital”; confirmed services/platforms and launch route set; media source model, releases, permissions and budgets; legal/contact/domain/team/location details; privacy/terms/consent/analytics; form provider, recipient, spam protection and privacy wording; verified work/trust/team data; browser/axe/zoom/device/performance QA scope; ESLint 9 deprecation/upgrade path; deployment plan.
- Holding-page Playwright assertions deliberately expect Phase 3 holding labels and no forms and must be updated as real pages and forms arrive.
- No sitemap, robots file, canonicals, Open Graph images, schema or indexing; all responses stay `noindex, nofollow`.
- ESLint 9.39.5 remains clean for the peer tree but prints a deprecation notice on install.

### Next step (await approval)
Phase 4: reusable service, platform and About page templates with original draft content (per the phase sequence), subject to owner confirmation of which offerings/routes are real and review of `change.md`. Do not begin Phase 4 until the owner explicitly approves Phase 3.

## Phase 4 — Reusable service, platform and About draft templates

- **Status:** Complete — awaiting owner review before Phase 5
- **Date:** 26 December 2026
- **Environment:** Windows, Node.js 26.1.0, npm 11.13.0, Git 2.54.0, Chromium (Playwright 1.66.1), Next.js 16.5.3 production server
- **Scope approved:** Owner replied “keep going” after the Phase 3 report, treated as approval for Phase 4: reusable service, platform and About page templates with original draft content. `/work`, `/insights`, `/contact`, `/creators` and `/press` remained holding pages; no forms, API routes or production media were built. All routes stay `noindex, nofollow`.

### Scope delivered
- Replaced 13 reserved holding routes with thin Server Component wrappers (metadata + template call), no dynamic `[slug]` routes: `/services` (`ServiceHub`), eight `/services/*` pages (`ServiceDetail`), three `/platforms/*` pages (`PlatformDetail`) and `/about` (`AboutPage`). Reusable UI: `PreviewStrip`, `Breadcrumbs` (`src/components/ui/Breadcrumbs/`), `ClosingCta`.
- Typed draft content added in `src/content/services.ts` (8 services, 3 groups, `serviceHub` models/FAQs/notes), `src/content/platforms.ts` (Instagram, TikTok, YouTube) and `src/content/about.ts`; `src/types/content.ts` extended. All copy is original 101 Social draft copy pending owner approval, with no pricing, timelines, client names, metrics or guarantees.
- **Hub (`/services`):** preview strip, hero, grouped offerings (3 groups, 8 service cards), 3 proposed engagement models + pending note, 3 platform-focus cards + no-logos/no-partnership note, static FAQ cards and closing CTA.
- **Service detail (8 pages):** hero with breadcrumbs, outcomes list, inclusions list, ink process band, honest related-work empty state linking `/work`, static FAQ cards and closing CTA.
- **Platform detail (3 pages):** hero with visible non-affiliation disclaimer, format cards, creator-selection considerations, related-services cards, static FAQ cards and closing CTA; platform names are plain text only.
- **About (`/about`):** hero story, purpose + statement, 3 beliefs, ink approach band (4 working steps), 3 differentiators, team/credentials pending panel (“Pending verified details”), closing CTA; partner/testimonial/award modules read only `published` trust entries and stay hidden while the arrays are empty.
- **Placeholders:** exactly one `MediaFrame` per Phase 4 page (13 total, all 4:5 `portrait`): `capabilities-strategy` (hub), each service/platform's own `service-*` manifest slot, and `about-editorial` (About). No `<img>`, `<video>`, `<iframe>`, canvas, play control or fake proof is rendered.
- **Holding pages:** `src/config/route-previews.ts` trimmed to 5 routes (`/work`, `/insights`, `/contact`, `/creators`, `/press`); `RouteHoldingPage` shows “Holding page · Phase 4” and inquiry pages still collect nothing.
- **Homepage/shell wording:** homepage service-card titles harmonized to “Creator & celebrity partnerships” and “Paid amplification” (link labels updated too); section lead/pending note describe Phase 4 draft service pages; heading “Six ways we can help.” kept. Footer note, header mega-menu/drawer notes, 404/error copy and code comments updated for Phase 4 and the five remaining holding pages.
- **Tests/tooling:** added `tests/phase-4.spec.ts` (6 tests); rewrote `tests/holding-pages.spec.ts` (6 tests for the 19-route map); `homepage.spec.ts` (5), `shell.spec.ts` (6) and `site-config.spec.ts` (2) unchanged; deleted `scripts/capture-phase-3.mjs`; added `scripts/capture-phase-4.mjs` and the `capture:phase-4` package script; updated media audit wording and media READMEs; added 23 screenshots under `docs/screenshots/phase-4/`.

### Implemented files (actual)
```text
src/content/
  services.ts                 NEW: 8 draft services, 3 groups, serviceHub, models, FAQs, notes, placeholders
  platforms.ts                NEW: Instagram, TikTok, YouTube draft platform entries
  about.ts                    NEW: draft About story, purpose, beliefs, approach, differentiators, team note
  home.ts                     service-card titles/labels harmonized; Phase 4 comment
src/types/content.ts          service/platform/media/service-group types for Phase 4 content
src/components/
  routes/ServiceHub/          NEW: hub template + CSS Module
  routes/ServiceDetail/       NEW: reusable service detail template + CSS Module
  routes/PlatformDetail/      NEW: reusable platform detail template + CSS Module
  routes/AboutPage/           NEW: About template + CSS Module
  routes/PreviewStrip/        NEW: shared draft preview strip
  routes/ClosingCta/          NEW: shared closing CTA band
  routes/RouteHoldingPage/    “Holding page · Phase 4”; related-action switch trimmed to remaining routes
  ui/Breadcrumbs/             NEW: accessible breadcrumb navigation
  ui/Icons.tsx                added CheckIcon
  shell/SiteHeader/           mega-menu and drawer notes for Phase 4
  shell/SiteFooter/           Phase 4 preview note
src/app/
  globals.css                 token comment updated; tokens unchanged
  not-found.tsx               404 copy references draft services/platforms/About + remaining holding pages
  (site)/services/page.tsx    ServiceHub wrapper
  (site)/services/{influencer-campaigns,creator-sourcing,content-production,paid-social,ambassadors-affiliates,events-activations,process,measurement}/page.tsx  ServiceDetail wrappers
  (site)/platforms/{instagram,tiktok,youtube}/page.tsx  PlatformDetail wrappers
  (site)/about/page.tsx       AboutPage wrapper
  (site)/page.tsx             homepage lead/pending-note wording updated
src/config/
  navigation.ts               Phase 4 comment; hrefs unchanged
  route-previews.ts           trimmed to 5 remaining holding routes
scripts/
  audit-media.mjs             report wording updated for Phase 4 draft pages
  capture-phase-4.mjs         NEW: 23-shot production capture -> docs/screenshots/phase-4/
tests/
  phase-4.spec.ts             NEW: 6 tests (content model + manifest slots, hub, 8 services, 3 platforms, About, overflow 320–1920)
  holding-pages.spec.ts       rewritten: 6 tests for 19-route map, 5 holding pages, 404
public/media/README.md, fonts/README.md   status wording updated to Phase 4
```
Deleted: `scripts/capture-phase-3.mjs`. Route count unchanged (19 page routes + `/_not-found` + `/icon.svg`); no dependencies added.

### Routes produced by the production build
| Route | Type | Phase 4 behaviour |
|---|---|---|
| `/` | Static prerender | 200; Phase 3 draft homepage, `noindex, nofollow`, 6 media placeholders |
| 13 Phase 4 draft routes | Static prerenders | 200; `noindex, nofollow`; one template each with one 4:5 placeholder, static FAQ cards, internal-only links, no forms: `/services`, `/services/{influencer-campaigns,creator-sourcing,content-production,paid-social,ambassadors-affiliates,events-activations,process,measurement}`, `/platforms/{instagram,tiktok,youtube}`, `/about` |
| 5 holding routes | Static prerenders | 200; `noindex`, “Holding page · Phase 4”, one visible H1, internal-only links, no forms: `/work`, `/insights`, `/contact`, `/creators`, `/press` |
| `/_not-found` | Next.js internal | 404 UI for unknown paths; `noindex`, accessible heading, “Back to the homepage” link |
| `/icon.svg` | Static asset | 200; provisional original geometric favicon, not approved brand media |

Next.js reported 22/22 static pages generated. No API routes, forms, sitemap, robots file, Open Graph images, schema, `/news`, `/privacy`, `/terms`, `/work/[slug]` or `/insights/[slug]` exist.

### Commands executed and actual results
| Command | Result |
|---|---|
| `npm run lint` | Exit 0; no findings |
| `npm run typecheck` | Exit 0; no findings |
| `npm run audit:media` | Exit 0; `37 slots / downloaded: 2 / pending_approval: 35 / errors: 0, warnings: 0`; report written to `docs/MEDIA-AUDIT.md` |
| `npm run test:e2e` (first full run) | Exit 0; 24 passed, 1 failed — hub test asserted “pending owner confirmation” in `models-note`, but the rendered text is `serviceHub.modelsNote` (“Draft engagement models — no pricing, minimum spend or turnaround time is published until confirmed.”). Test assertion corrected only; no app code changed. |
| `npm run test:e2e` (final full run, after test-only fix) | Exit 0; Next.js 16.5.3 production build: compiled in 835ms, TypeScript 3.1s, 22/22 static pages in 834ms; Playwright Chromium **25 passed (23.1s)** |
| `npm run start -- --hostname 127.0.0.1 --port 3100` then `npm run capture:phase-4` | Capture printed `404 status: 404` and `Captured Phase 4 screenshots in docs\screenshots\phase-4`; 23 screenshots; no browser console/page errors; production server stopped afterward |

### Playwright coverage (25 passing tests)
- `tests/phase-4.spec.ts` — 6 tests: (1) content model — 8 unique services, 3 groups, each draft with `service-*` placeholder slot tagged 4:5 and `relatedWorkSlugs: []`, 3 platforms with non-affiliation disclaimer and valid related service slugs, hub 3 models and ≥4 FAQs, About structures, internal closing CTA targets, no “101digital”/URLs/reference names in copy, and 13 unique placeholder slots all mapped to `pending_approval` manifest assets; (2) hub — status/title/robots/H1, preview strip, breadcrumbs, hero links, honest media/no forms/no external links/no “101digital”, 3 groups + 8 service cards with exact routes, 3 models + `serviceHub.modelsNote` + no-pricing wording, 3 platform cards + no-logos note, FAQ cards, closing CTA links, no holding label, internal links only, no console errors; (3) all 8 service pages — status/title/robots/H1, preview strip, breadcrumbs, placeholder, outcome count + heading, inclusion count + heading, 4 process steps + heading, related-work empty state linking `/work`, FAQ count + heading, closing CTA links, no holding label, internal links only; (4) all 3 platform pages — status/title/robots/H1, preview strip, breadcrumbs, visible disclaimer with non-affiliation wording, placeholder, format cards + heading, consideration list, related-service cards with exact routes, FAQ count, closing CTA links, no holding label, internal links only; (5) About — status/title/robots/H1, preview strip, breadcrumbs, hero links, placeholder, purpose heading + statement, 3 beliefs, 4 approach steps + `/services/process` link, 3 differentiators, “Pending verified details”, no approved partner/testimonial/award modules or blockquotes, no fabricated proof phrases, closing CTA links, no holding label, internal links only; (6) responsive overflow — all 13 draft routes at 320 and 768px plus 5 representative routes (`/services`, `/services/creator-sourcing`, `/services/process`, `/platforms/instagram`, `/about`) at 360, 390, 480, 1024, 1280, 1440 and 1920px, no horizontal document overflow.
- `tests/holding-pages.spec.ts` — 6 tests: navigation covers exactly `/` + 13 Phase 4 drafts + 5 holding routes (19 unique hrefs); all 19 routes return 200 with `noindex`/`nofollow`, one visible H1, no forms, no unapproved media and only internal links, with the “Holding page · Phase 4” label and homepage back link only on the 5 holding routes; `/work` holding copy and back link; inquiry holding pages state nothing is collected; holding pages do not overflow at 320/768px; `/phase-4-unknown-route` returns real HTTP 404 with `noindex`, new 404 wording and working “Back to the homepage” link.
- `tests/homepage.spec.ts` — 5 tests (unchanged): structure/honesty (including harmonized service-card links and title “Six ways we can help.”), self-hosted fonts, WCAG AA contrast pairs, Reveal, no overflow at 9 widths.
- `tests/shell.spec.ts` — 6 tests (unchanged): desktop menus, sticky/active header, mobile drawer, tablet backdrop, footer approved links only, skip link.
- `tests/site-config.spec.ts` — 2 tests (unchanged): placeholder guards and configured values.

### Screenshots and manual checks
All screenshots are the project's own Phase 4 build, captured from the production server on `http://127.0.0.1:3100` and stored under `docs/screenshots/phase-4/`:

| File | Viewport | Dimensions |
|---|---|---|
| `services-hub-desktop-top.png` | 1440×900 | 1440×900 |
| `services-hub-desktop-full.png` | 1440×900 | 1440×6393 |
| `services-hub-tablet-top.png` | 768×1024 | 768×1024 |
| `services-hub-tablet-full.png` | 768×1024 | 768×7935 |
| `services-hub-mobile-top.png` | 390×844 | 390×844 |
| `services-hub-mobile-full.png` | 390×844 | 390×9451 |
| `service-detail-desktop-top.png` | 1440×900 | 1440×900 |
| `service-detail-desktop-full.png` | 1440×900 | 1440×5414 |
| `service-detail-mobile-full.png` | 390×844 | 390×7281 |
| `service-process-desktop-full.png` | 1440×900 | 1440×5255 |
| `platform-detail-desktop-top.png` | 1440×900 | 1440×900 |
| `platform-detail-desktop-full.png` | 1440×900 | 1440×5118 |
| `platform-detail-mobile-full.png` | 390×844 | 390×7427 |
| `about-desktop-top.png` | 1440×900 | 1440×900 |
| `about-desktop-full.png` | 1440×900 | 1440×5471 |
| `about-tablet-full.png` | 768×1024 | 768×6339 |
| `about-mobile-top.png` | 390×844 | 390×844 |
| `about-mobile-full.png` | 390×844 | 390×7051 |
| `services-menu-open.png` | 1440×900 | 1440×900 |
| `mobile-drawer-open.png` | 390×844 | 390×844 |
| `holding-work-desktop.png` | 1440×900 | 1440×900 |
| `holding-work-mobile.png` | 390×844 | 390×844 |
| `not-found-desktop.png` | 1440×900 | 1440×900 |

- Visually reviewed after capture: services hub, service detail, platform detail and About desktop top and full pages; hub mobile top, About mobile top, mobile drawer open, desktop Services mega-menu open, `/work` holding page desktop and 404 desktop. Layout, typography, section rhythm, footer notes and “Media pending” placeholders were confirmed; not every individual tablet/mobile/service-process full capture was opened individually.
- Automated checks confirmed no horizontal overflow on all 13 draft routes at 320/768px and representative routes through 1920px, no console/page errors, no unapproved media, no forms and internal-only links; the 404 route returned HTTP 404 in the capture run.
- **Not yet run:** Firefox, WebKit, automated axe, real 200% browser zoom, screen-reader smoke, real-device testing, Lighthouse/performance measurements, full-site responsive QA with real media/content, form/API tests. No unverified claim is made for these.

### Media
- **Manifest slots:** 37 total. **Downloaded fonts:** 2. **Pending approval:** 35. **Approved photography/video/logo/proof media:** 0. **Audit errors/warnings:** 0/0.
- The two downloaded files remain the open-source Manrope and Inter WOFF2 files under SIL OFL 1.1 (hashes unchanged from Phase 2).
- Phase 4 pages render 13 original CSS/SVG `MediaFrame` placeholders (one per page, all 4:5 `portrait`) mapped to manifest ids `capabilities-strategy` (hub), `service-influencer-campaigns`, `service-creator-sourcing`, `service-content-production`, `service-paid-social`, `service-ambassadors-affiliates`, `service-events-activations`, `service-process`, `service-measurement`, `service-instagram`, `service-tiktok`, `service-youtube` and `about-editorial`. With the homepage's 6 placeholders there are 19 across built pages. No `<img>`, `<video>`, `<iframe>`, canvas, play control, client logo or fake work is rendered.
- All 35 non-font slots remain `pending_approval`; `docs/asset-manifest.json` and downloaded media were not modified in Phase 4; `docs/MEDIA-AUDIT.md` regenerated with Phase 4 wording.

### Open issues and decisions carried forward
- Owner review/sign-off of Phase 4 template copy and layout (D-02, D-09, D-10) and the earlier working defaults (palette, fonts, wordmark/favicon, shell, motion).
- 35 media/proof slots blocked on approvals and releases; trust modules hidden while empty; service related-work empty states; Insights omitted; About team panel shows pending status only.
- Unresolved owner decisions (full list with IDs in root `change.md`): role/placement of “101digital”; confirmed services/platforms and launch route set; media source model, releases, permissions and budgets; legal/contact/domain/team/location details; privacy/terms/consent/analytics; form provider, recipient, spam protection and privacy wording; verified work/trust/team data; browser/axe/zoom/device/performance QA scope; ESLint 9 deprecation/upgrade path; deployment plan.
- Holding-page Playwright assertions expect the Phase 4 holding label and no forms on the 5 remaining holding routes and must be updated deliberately as later pages and forms arrive.
- No sitemap, robots file, canonicals, Open Graph images, schema or indexing; all responses stay `noindex, nofollow`.
- ESLint 9.39.5 remains clean for the peer tree but prints a deprecation notice on install.

### Next step (await approval)
Phase 5 in the owner's phase sequence has not started. Wait for explicit owner approval of Phase 4 and review of `change.md` before beginning it.

---

## Phase 5 log — 26 December 2026
**Date / phase / scope:** 26 December 2026 — Phase 5: Work archive and case-study detail, Insights index and article detail, and a News empty-state template with original draft content. Followed the owner's “keep going” after the Phase 4 report; all routes stayed `noindex, nofollow` review drafts, no forms, API routes or production media were built, and 35 non-font media slots remained `pending_approval`.

### Implemented files and routes
- **Content/types/helpers:** new `src/content/work.ts` (3 published illustrative concepts `product-storytelling`, `launch-moments`, `always-on-series` + draft gate fixture `unpublished-preview-example`; `workPage`, `publishedCaseStudies`, `workCategories`, `isPublishableCaseStudy`, `getPublishedCaseStudy`, `getRelatedCaseStudies`), `src/content/insights.ts` (3 published original articles `briefs-that-leave-room`, `creator-fit-beyond-reach`, `measurement-after-the-scroll` + draft gate fixture `unpublished-article-example`; `insightsPage`, `publishedArticles`, `insightCategories`, `isPublishableArticle`, `getPublishedArticle`, `getRelatedArticles`), `src/content/news.ts` (`newsPage`, empty `newsUpdates`, `publishedNewsUpdates`), `src/lib/category.ts` (`resolveActiveCategory`, `countItemsByCategory`); `src/types/content.ts` extended with `ArticleSection`, `Article` and `Metric` fields.
- **Templates/shared UI:** new `src/components/routes/{WorkArchive,WorkCard,CaseStudyDetail,InsightsIndex,ArticleCard,ArticleDetail,NewsPage}/` (Server Component templates + CSS Modules) and `src/components/ui/{CategoryFilter,EmptyState}/`. `CategoryFilter` renders server-rendered internal links with counts and `aria-current="true"`; `EmptyState` renders reusable empty-state blocks. All Phase 5 pages reuse `PreviewStrip`, `Breadcrumbs`, `ClosingCta`, `MediaFrame` and `Reveal`.
- **Route files:** `/work` (`src/app/(site)/work/page.tsx`) and `/insights` (`src/app/(site)/insights/page.tsx`) are dynamic Server Components awaiting `searchParams` and resolving `?category=` with `resolveActiveCategory`; `/work/[slug]/page.tsx` and `/insights/[slug]/page.tsx` use `generateStaticParams` from published entries only + `dynamicParams = false` + `notFound()`; `/news/page.tsx` is static. `generateMetadata` derives titles/descriptions from typed content.
- **Work archive (`/work`):** preview strip; hero with breadcrumbs, “Start a campaign” `/contact`, “Explore services” `/services`, archive status panel (`work-count` 03); derived category filter (`All` + 3 categories) and `work-results-count`; three `WorkCard` items labelled “Illustrative concept” with no client/result/metric links; honesty note; filtered empty state with “Show all concepts” when a category has no visible items; all-empty state when no items are publishable; closing CTA `/contact` and `/services`. Invalid, unknown, differently-cased and draft-only categories fall back to all items.
- **Case-study detail (`/work/[slug]`):** preview strip, breadcrumbs (Home / Work / title), category eyebrow, H1/summary, “All work” `/work`, illustrative disclaimer (`illustrative-disclaimer`) or verified client line and metrics only when approved data exists; sections for objective, approach, ink execution band (numbered steps), deliverables with `CheckIcon` list, two-frame gallery (`gallery-slots`), 16:9 `reel`-art video placeholder slot, conditional verified-results metrics list, related concept cards (`related-work`, 2 per concept) and closing CTA. No `<img>`, `<video>`, player controls, blockquote, client name or metric renders for the illustrative concepts.
- **Insights index (`/insights`):** preview strip; hero with breadcrumbs, CTAs, reading-list status panel (`insights-count` 03); derived category filter (`All` + 3 categories) and `insights-results-count`; three `ArticleCard` items with category, “Original article” badge and the explicit note “Author and date unset until verified”; filtered/all-empty states; contextual news cross-link section (`news-crosslink` → `/news`); closing CTA `/contact` and `/work`.
- **Article detail (`/insights/[slug]`):** preview strip, breadcrumbs (Home / Insights / title), H1/summary, “All insights” `/insights`, unset-metadata note (no `<time>`, byline or date), 16:9 cover placeholder, “In short” key-points list (`article-key-points`), structured section blocks (`article-section`) with optional bullet lists, draft note (`draft-note`), two related `ArticleCard` items (`related-articles`) and closing CTA `/contact` and `/work`.
- **News (`/news`):** preview strip, hero with breadcrumbs, CTAs `/contact` and `/insights`, newsroom status panel (`news-count` 00), meaningful empty state (`news-empty`: “No news updates to share yet.”) with `/insights` and `/press` links, and closing CTA `/contact` and `/press`. News updates render only from published non-empty entries (currently none). `/news` is not in the header/footer navigation; it is linked contextually from `/insights`.
- **Remaining holding pages/shell wording:** `src/config/route-previews.ts` trimmed to `/contact`, `/creators` and `/press`; `RouteHoldingPage` now shows “Holding page · Phase 5” and simplified inquiry-only related actions; `SiteHeader` mega-menu/drawer notes, `SiteFooter` preview note, `src/config/navigation.ts` comment, `src/app/not-found.tsx` wording and `scripts/audit-media.mjs` report wording updated for Phase 5.
- **Tests/tooling/docs:** new `tests/phase-5.spec.ts` (10 tests); updated `tests/holding-pages.spec.ts` (19 nav hrefs = `/` + 13 Phase 4 + `/work` + `/insights` + 3 holding; Phase 5 label/copy/404) and `tests/phase-4.spec.ts` built-route set; deleted `scripts/capture-phase-4.mjs`, added `scripts/capture-phase-5.mjs` and `package.json` script `capture:phase-5`; regenerated `docs/MEDIA-AUDIT.md`; added 30 screenshots in `docs/screenshots/phase-5/`; updated docs and root `change.md`.
- **Built routes:** Next.js 16.5.3 production build reports 26 page routes: `/`, 13 Phase 4 routes, `/work` (`ƒ`), `/work/[slug]` with 3 SSG children (`product-storytelling`, `launch-moments`, `always-on-series`), `/insights` (`ƒ`), `/insights/[slug]` with 3 SSG children (`briefs-that-leave-room`, `creator-fit-beyond-reach`, `measurement-after-the-scroll`), `/news`, and 3 holding routes (`/contact`, `/creators`, `/press`); plus `/_not-found` and `/icon.svg`. No API routes, forms, sitemap, robots, schema, `/privacy` or `/terms` exist.

### Commands executed + actual results
- `npm run lint` → exit 0, no findings.
- `npm run typecheck` → exit 0, no findings.
- `npm run audit:media` → exit 0; `Media audit: 37 slots / downloaded: 2 / pending_approval: 35 / errors: 0, warnings: 0`; report written to `docs/MEDIA-AUDIT.md` with Phase 5 wording.
- `npm run test:e2e` → Next.js 16.5.3 production build succeeded with 26 page routes; Playwright Chromium **35 passed (33.7s)** on the final run.
- `npm run start -- --hostname 127.0.0.1 --port 3100` + `npm run capture:phase-5` → printed `Draft work detail status: 404` and `Captured Phase 5 screenshots in docs\screenshots\phase-5`; 30 screenshots; no browser console or page errors; production server stopped afterward.

### Playwright coverage (35 passing tests)
- `phase-5.spec.ts` (10): (1) content model/gating/category helpers — 4 case studies with 3 publishable illustrative concepts, derived categories, draft fixture excluded, verified-vs-illustrative gating including missing client/metrics/evidence/status failures, manifest `pending_approval` checks, related concepts, 4 articles with 3 publishable entries, unset author/date, original section/key-point shapes, draft article gate, empty news, `resolveActiveCategory`/`countItemsByCategory` and copy scans for “101digital”/reference names/URLs; (2) Work archive — honest page checks (status/title/noindex/H1/no forms/no unapproved media/internal-only links/no `<time>`), preview strip, count “03”, three illustrative cards, no draft category/slug text, derived filters and `aria-current`, active filter URL, results count, placeholder figures and honesty note; filtered category returns 1 card, duplicate params use first value, invalid/draft/case-mismatch categories fall back to all 3; (3) case-study detail — all 3 concepts render preview strip, breadcrumbs, H1, disclaimer, placeholders including `reel` video slot and gallery slots, objective/approach, numbered execution list, deliverables list, related cards and closing CTA, with no client line, metrics or blockquotes; (4) draft and unknown work detail slugs return real 404 with `noindex` and no leaked draft copy; (5) Insights index — 3 article cards with “Original article”, unset-metadata note, no `<time>`, derived filters/counts, placeholders, contextual `/news` cross-link while `/news` stays out of header/footer, valid category filter returns 1 card, invalid/draft/case-mismatch categories fall back to all 3; (6) article detail — all 3 articles render preview strip, breadcrumbs, cover/related placeholders, key points, structured sections/bullets, draft note, related cards and closing CTA, with no draft/byline/date text; (7) draft and unknown article slugs return real 404 with `noindex`; (8) News — H1, preview strip, count “00”, no update cards/lists, meaningful empty state with `/insights` and `/press` links, `/news` absent from header/footer, closing CTA, no invented announcement wording; (9) no-JavaScript run — `/work?category=Ambassador%20program` shows exactly `always-on-series`, `/insights?category=Measurement` shows exactly `measurement-after-the-scroll`, filter links point to `/work`, and `/news` empty state is visible; (10) overflow — the five representative Phase 5 routes at 320/768px and five routes at 390, 1024, 1440 and 1920px have no horizontal document overflow.
- `holding-pages.spec.ts` (6): navigation covers `/` + 13 Phase 4 drafts + 2 Phase 5 indexes + 3 holding routes (19 unique hrefs; `/news` and detail routes excluded); all 19 linked routes return 200 with `noindex`/`nofollow`, one visible H1, no forms, no unapproved media and internal-only links, with “Holding page · Phase 5” only on the 3 holding routes; `/press` holding copy; inquiry pages state nothing is collected; holding pages do not overflow at 320/768px; `/phase-5-unknown-route` returns real HTTP 404 with updated wording and working “Back to the homepage” link.
- `phase-4.spec.ts` (6, updated built-route set) plus `homepage.spec.ts` (5), `shell.spec.ts` (6) and `site-config.spec.ts` (2) — unchanged assertions still pass in the same 35-test run.

### Screenshots and manual checks
All screenshots are the project's own Phase 5 build, captured from the production server on `http://127.0.0.1:3100` and stored under `docs/screenshots/phase-5/`:

| File | Viewport | Dimensions |
|---|---|---|
| `work-archive-desktop-top.png` | 1440×900 | 1440×900 |
| `work-archive-desktop-full.png` | 1440×900 | 1440×3629 |
| `work-archive-filtered-desktop-full.png` | 1440×900 | 1440×3251 |
| `work-archive-tablet-top.png` | 768×1024 | 768×1024 |
| `work-archive-tablet-full.png` | 768×1024 | 768×4113 |
| `work-archive-mobile-top.png` | 390×844 | 390×844 |
| `work-archive-mobile-full.png` | 390×844 | 390×5464 |
| `case-study-desktop-top.png` | 1440×900 | 1440×900 |
| `case-study-desktop-full.png` | 1440×900 | 1440×7457 |
| `case-study-alt-desktop-full.png` | 1440×900 | 1440×7215 |
| `case-study-tablet-full.png` | 768×1024 | 768×8896 |
| `case-study-mobile-full.png` | 390×844 | 390×8249 |
| `insights-index-desktop-top.png` | 1440×900 | 1440×900 |
| `insights-index-desktop-full.png` | 1440×900 | 1440×3559 |
| `insights-index-filtered-desktop-full.png` | 1440×900 | 1440×3536 |
| `insights-index-tablet-top.png` | 768×1024 | 768×1024 |
| `insights-index-tablet-full.png` | 768×1024 | 768×4101 |
| `insights-index-mobile-top.png` | 390×844 | 390×844 |
| `insights-index-mobile-full.png` | 390×844 | 390×5444 |
| `article-desktop-top.png` | 1440×900 | 1440×900 |
| `article-desktop-full.png` | 1440×900 | 1440×5151 |
| `article-alt-desktop-full.png` | 1440×900 | 1440×5191 |
| `article-tablet-full.png` | 768×1024 | 768×5679 |
| `article-mobile-full.png` | 390×844 | 390×6379 |
| `news-desktop-top.png` | 1440×900 | 1440×900 |
| `news-desktop-full.png` | 1440×900 | 1440×2561 |
| `news-tablet-full.png` | 768×1024 | 768×2566 |
| `news-mobile-full.png` | 390×844 | 390×3348 |
| `holding-press-desktop-full.png` | 1440×900 | 1440×1482 |
| `not-found-draft-work-desktop.png` | 1440×900 | 1440×900 |

- Visually reviewed after capture: work archive top/full, filtered archive, case-study desktop top/full and mobile, Insights index top/full/filtered, article desktop top/full and mobile, news desktop/full and mobile, mobile archive top/full, `/press` holding page and the draft-work 404. Not every individual tablet capture was individually opened.
- Automated checks confirmed no horizontal overflow on representative Phase 5 routes from 320px to 1920px, no console/page errors, no unapproved media, no forms and internal-only links; the draft work detail returned HTTP 404 in the capture run.
- **Not yet run:** Firefox, WebKit, automated axe, real 200% browser zoom, screen-reader smoke, real-device testing, Lighthouse/performance measurements, full-site responsive QA with real media/content, form/API tests, deployment smoke tests. No unverified claim is made for these.

### Media
- **Manifest slots:** 37 total. **Downloaded fonts:** 2. **Pending approval:** 35. **Approved photography/video/logo/proof media:** 0. **Audit errors/warnings:** 0/0.
- The two downloaded files remain the open-source Manrope and Inter WOFF2 files under SIL OFL 1.1 (hashes unchanged from Phase 2).
- Phase 5 pages render 33 original CSS/SVG `MediaFrame` placeholder frames across the current routes using existing `pending_approval` manifest ids: Work archive 3 card placeholders (`work-feature-01/02/03`); each case-study detail 6 frames (hero `work-feature-0x`, two `work-detail-gallery` frames at 3:2 and 4:5, one `work-detail-video · 16:9` with `reel` art, two related cards); Insights index 3 card covers (`insight-cover · 16:9`); each article detail 3 frames (cover plus two related covers); News 0 (empty state). No `<img>`, `<video>`, `<iframe>`, canvas, play control, client logo or fake work is rendered.
- All 35 non-font slots remain `pending_approval`; `docs/asset-manifest.json` and downloaded media were not modified in Phase 5; `docs/MEDIA-AUDIT.md` regenerated with Phase 5 wording.

### Open issues and decisions carried forward
- Owner review/sign-off of Phase 5 Work/Insights/News draft copy and templates (D-06, D-08, D-09, D-10) and the earlier working defaults (palette, fonts, wordmark/favicon, shell, motion) and Phase 4 drafts.
- 35 media/proof slots blocked on approvals and releases; trust modules remain hidden while empty; no verified client names, metrics, quotes, results, bylines, dates or news updates exist; News stays empty; homepage Insights stays omitted; About team panel shows pending status only.
- Unresolved owner decisions (full list with IDs in root `change.md`): role/placement of “101digital”; confirmed services/platforms and launch route set including whether `/news`, `/work/[slug]` and `/insights/[slug]` belong at launch; media source model, releases, permissions and budgets; legal/contact/domain/team/location details; privacy/terms/consent/analytics; form provider, recipient, spam protection and privacy wording; verified work/trust/team data; browser/axe/zoom/device/performance QA scope; ESLint 9 deprecation/upgrade path; deployment plan.
- Playwright assertions expect the Phase 5 holding label on the three remaining inquiry routes, the three illustrative concepts and derived categories, unset article metadata, the empty news state and real 404s for phase-5 draft fixtures; update deliberately as later phases replace or populate them.
- No sitemap, robots file, canonicals, Open Graph images, schema or indexing; all responses stay `noindex, nofollow`.
- ESLint 9.39.5 remains clean for the peer tree but prints a deprecation notice on install.

### Next step (await approval)
Phase 6 has not started. Wait for explicit owner approval of Phase 5 and review of `change.md` before beginning it.

---

## Later phases
Not started (Phase 6 onward). Add one entry per approved phase using the same structure and actual evidence only.
