# Implementation backlog — 101 Social

Last updated: 26 December 2026 after Phase 3. Phase 3 is complete and awaiting owner review; Phase 4 and later phases have not started. Open owner decisions D-01 to D-13 and working defaults W-01 to W-09 are tracked in root [`change.md`](../change.md).

| Task | Status | Required action |
|---|---|---|
| Existing docs pack reviewed | Done (Phase 1; status refreshed after Phase 3) | All original docs read; Phase 3 updates applied to architecture, design, assets, QA, routes, motion, SEO, notes, homepage spec, readme and logs |
| Public reference page research | Done for Phase 1 | 10 pages plus menus, hero/reel, work and motion observed live in Chromium on 25 Dec 2026; see `INSPECTION.md` |
| Original visual system | Homepage built with Phase 2 defaults; owner sign-off pending | Review palette, Manrope/Inter typography, wordmark/signal, favicon, layout, homepage and motion defaults in `change.md` (W-01 to W-05) |
| Next.js scaffold | Done (Phase 1; unchanged in Phases 2–3) | Pinned Next 16.5.3 / React 19.3.1 / TypeScript 6.0.3; no dependencies added in Phase 2 or 3 |
| Homepage + fonts | Done (Phase 3 draft awaiting review) | `/` is the original `noindex` draft homepage built from `docs/HOMEPAGE.md` and `src/content/home.ts`; Manrope/Inter self-hosted OFL 1.1 files; 19 Playwright tests pass; 10 Phase 3 screenshots |
| Asset inventory | Done (37 slots; manifest unchanged in Phase 3) | 2 downloaded fonts, 35 `pending_approval`; owner confirm owned vs licensed media and approvals |
| Actual media download | Partial — fonts only | Fonts downloaded and verified by hashes/licenses; photography, video, logos, proof and press kit remain blocked until approved sources/releases exist |
| Media audit | Done (Phase 2 tooling; re-run in Phase 3) | `npm run audit:media` passes with 0 errors/0 warnings and writes `MEDIA-AUDIT.md`; re-run after any asset change |
| Global navigation/footer | Done (Phase 2; Phase 3 wording/links updated) | Shared sticky header, accessible desktop menus, modal mobile drawer, skip link, config-driven footer and 18 honest Phase 3 holding pages |
| Consent/analytics | No tracking present; decision pending | No analytics, cookies, third-party embeds or consent banner in Phase 3; resolve D-06 before adding any tracking |
| Homepage | Done — Phase 3 draft awaiting review | 7 sections + preview strip per `docs/HOMEPAGE.md`; 3 labelled illustrative concepts; 6 honest media placeholders; trust modules hidden, Insights omitted; owner copy sign-off pending (D-09) |
| Inner routes | Phase 2/3 holding pages only | Real templates per `ROUTE-MATRIX.md` await confirmed services/platforms and later-phase approval |
| Work and trust data | Blocked on content | Obtain verified case studies, metrics evidence, permissioned media, testimonials, partners and awards; trust arrays intentionally empty; homepage shows illustrative concepts only |
| Insights and news | Pending content | Original publishable entries only; meaningful empty states; homepage Insights omitted until articles exist; confirm whether `/news` is needed |
| Contact/creator/press flows | Holding pages only (no forms) | Resolve provider, recipient, privacy/consent and routing (D-07); implement server validation in a later approved phase; holding pages collect nothing |
| Business config | Pending owner | Replace placeholders in `src/config/site.ts`; clarify “101digital” relationship and approved placement (D-01, D-05) |
| SEO and legal | Pending | Real origin, privacy/terms approval, indexing/robots/sitemap/schema at launch; every response is currently `noindex, nofollow` |
| Visual/functional QA | Phase 3 checks passed; broader QA pending | Chromium homepage checks at 9 widths, contrast, fonts, reveal and 10 screenshots reviewed; Firefox/WebKit, axe, real 200% zoom, screen-reader/device testing, performance audits and full-site regression still required (D-11) |
| Dependency maintenance | Open upstream limitation | ESLint 9.39.5 is clean with `eslint-config-next@16.5.3` but prints a deprecation notice; revisit once `eslint-config-next` supports ESLint 10 without invalid peer ranges (D-12) |
| Production release | Not started | Complete approvals, deployment, domain/DNS and real delivery smoke tests (D-13) |

## Phase 1 log — 25 December 2026
**Date / phase / scope:** 25 December 2026 — Phase 1: docs review, live reference inspection, Next.js scaffold, foundational tokens/config/types/asset slots, foundation preview and evidence. Phase 1 was approved by the owner before Phase 2 began.

**Implemented files and routes:**
- `src/app/`: `layout.tsx`, `page.tsx`, `page.module.css`, `globals.css`, `not-found.tsx`, `error.tsx`, `status.module.css`, provisional `icon.svg`.
- `src/config/site.ts`, `src/content/trust.ts`, `src/types/content.ts`.
- `public/media/README.md` plus 9 empty category directories with `.gitkeep`.
- `tests/foundation.spec.ts`, `tests/site-config.spec.ts`.
- Root config/docs: `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `playwright.config.ts`, `.gitignore`, `.env.example`, `README.md`; new `docs/ROUTE-MATRIX.md`, `docs/PHASE-LOG.md`, `docs/screenshots/phase-1/`.
- Built routes: `/` (static preview, 200), `/_not-found` (Next internal, 404 UI), `/icon.svg` (static provisional icon). All other planned routes were unimplemented and resolved to 404.

**Commands executed + actual results:**
- `npm ls --all --parseable` → exit 0, no invalid/missing peers.
- `npm run lint` → exit 0, no findings.
- `npm run typecheck` → exit 0, no findings.
- `npm run test:e2e` → Next 16.5.3 production build succeeded (4/4 static pages), Playwright Chromium: **5 passed (7.2s)**.
- `npx playwright install chromium` → installed Playwright Chromium 1260 / Chrome for Testing 161.0.8219.4 for `@playwright/test@1.66.1`.
- Resolved ESLint peer conflict: switched from ESLint 10.17.0 to 9.39.5; clean peer tree, deprecation notice noted above.

**Responsive checks/screenshots:**
- Automated overflow checks passed at 320, 360, 390, 480, 768, 1024, 1280, 1440 and 1920 px (Chromium production build).
- Manual preview checks at 1440 and 390 px: no console/page errors, no failed requests, `scrollWidth === clientWidth`; 768 px full page and 320 px top captures reviewed.
- 404 returned HTTP 404, one H1, noindex and working link to `/`. Reduced-motion emulation set the 404 action transition duration to `1e-05s`.
- Screenshots in `docs/screenshots/phase-1/`: `foundation-desktop-top.png` (1440×900), `foundation-desktop-full.png` (1440×3601), `foundation-mobile-top.png` (390×844), `foundation-mobile-full.png` (390×5245), `not-found-desktop.png` (1440×900).
- Not yet covered: Firefox/WebKit, axe, real 200% browser zoom, full-site responsive QA.

**Asset approvals/download results:** 0 approved, 0 downloaded. All 37 slots in `docs/asset-manifest.json` remained `pending_approval`; manifest unchanged. `public/media/` had no production media. Provisional favicon and CSS specimens were original project code, not approved brand assets.

**Remaining issues or blockers:** owner had not approved final style frame, services/platform coverage, media source model, logo/brand guidelines, contact/legal details or “101digital” usage; forms/transport needed later decisions; ESLint 9 deprecation tracked above.

**Owner decisions:** Phase 1 scope approved; original code/classes required; “101digital” may be mentioned where needed but its relationship is unspecified and not used publicly yet; owner's 10-phase plan takes precedence.

**Next step (await approval):** Phase 2 — full visual style frame and asset preparation. (Phase 2 was subsequently approved and completed; see below.)

## Phase 2 log — 26 December 2026
**Date / phase / scope:** 26 December 2026 — Phase 2: original visual style frame, self-hosted typography, responsive layout shell (header, desktop menus, mobile drawer, footer), 18 honest holding pages, media audit tooling and consent approach, with tests, screenshots and updated docs. Owner approved proceeding to Phase 2; no final homepage or inner page content/forms were built.

**Implemented files and routes:**
- **Root/global:** `src/app/layout.tsx` (local `manrope`/`inter` fonts via `next/font/local`, Phase 2 metadata, `noindex, nofollow`), `src/app/globals.css` (Phase 2 tokens, font stacks, header heights, focus/selection/reduced-motion), updated `src/app/not-found.tsx`, `src/app/error.tsx`, `src/app/status.module.css`.
- **Route group and pages:** `src/app/(site)/layout.tsx` + CSS; `src/app/(site)/page.tsx` + CSS (editorial visual style frame at `/`); 18 holding page files under `src/app/(site)/` using shared `RouteHoldingPage` for `/services`, `/services/{influencer-campaigns,creator-sourcing,content-production,paid-social,ambassadors-affiliates,events-activations,process,measurement}`, `/platforms/{instagram,tiktok,youtube}`, `/work`, `/about`, `/insights`, `/contact`, `/creators`, `/press`.
- **Components/libs:** `src/components/shell/{SiteHeader,SiteFooter}`; `src/components/brand/Wordmark`; `src/components/ui/{ButtonLink,Icons}`; `src/components/media/MediaFrame`; `src/components/motion/Reveal`; `src/components/routes/RouteHoldingPage`; `src/lib/cx.ts`; `src/config/{navigation,route-previews}.ts`.
- **Fonts/media:** downloaded and verified `public/media/fonts/manrope.woff2` (24,532 bytes) and `inter.woff2` (48,368 bytes) from Fontsource 5.3.2 with OFL 1.1 texts (`OFL-Manrope.txt`, `OFL-Inter.txt`) and `public/media/fonts/README.md`; updated `docs/asset-manifest.json` (37 slots: 2 fonts `downloaded`, 35 `pending_approval`); added `scripts/audit-media.mjs`, generated `docs/MEDIA-AUDIT.md` (37 slots / 2 downloaded / 35 pending / 0 errors / 0 warnings).
- **Scripts/tests/docs:** `scripts/capture-phase-2.mjs`; `package.json` scripts `audit:media` and `capture:phase-2`; tests `style-frame.spec.ts` (5), `shell.spec.ts` (6), `holding-pages.spec.ts` (6), kept `site-config.spec.ts` (2); removed Phase 1 `src/app/page.tsx`, `src/app/page.module.css`, `tests/foundation.spec.ts`, `public/media/fonts/.gitkeep`; created root `change.md`; refreshed docs and `docs/screenshots/phase-2/` (8 PNGs).
- **Built routes:** Next.js 16.5.3 production build reports 22/22 static pages generated; route list includes `/`, 18 holding pages, `/_not-found` and `/icon.svg` (the internal not-found route is listed alongside the 19 user-facing page routes). Every response is `noindex, nofollow`; no API routes, forms, sitemap, robots, detail routes, `/news`, `/privacy` or `/terms` exist.

**Commands executed + actual results:**
- `npm run lint` → exit 0, no findings (also passed before final test run after the font-constant rename).
- `npm run typecheck` → exit 0, no findings.
- `npm run audit:media` → exit 0; output: `Media audit: 37 slots / downloaded: 2 / pending_approval: 35 / errors: 0, warnings: 0`; wrote `docs/MEDIA-AUDIT.md`.
- `npm run test:e2e` → ran `npm run build` then Playwright; Next.js 16.5.3 Turbopack compiled successfully (2.7s), TypeScript 8.1s, 22/22 static pages generated (1,953ms), route list as above; **19 passed (37.6s)** in Chromium.
- `npm run start -- --hostname 127.0.0.1 --port 3100` + `npm run capture:phase-2` → production server listened on 3100; capture script printed `404 status: 404` and `Captured Phase 2 screenshots in docs\screenshots\phase-2`; no browser errors reported; server stopped after capture.
- First Phase 2 e2e attempt produced 18 passed / 1 failed: the font test expected computed heading family to contain `manrope`, but Next 16 generated `headingfont` from the const name. Fixed by renaming consts `headingFont`/`bodyFont` to `manrope`/`inter`; rerun passed all 19 tests.
- First screenshot review led to fixes for wordmark spacing, standalone page brand/eyebrow layout and drawer animation capture timing; all eight screenshots were recaptured and reviewed after fixes.

**Playwright coverage (19 passing tests):**
- `style-frame.spec.ts` (5): style-frame tokens/content/placeholders/`noindex`/no forms/no external requests; self-hosted Manrope + Inter with no remote font requests; key WCAG AA contrast pairs; Reveal with JS/in-view, no-JS visibility and reduced-motion; no horizontal overflow at 320, 360, 390, 480, 768, 1024, 1280, 1440 and 1920px.
- `shell.spec.ts` (6): desktop Services/Contact menus open, Escape/outside click/route change/focus-out closes and focus restoration; sticky header compacts on scroll and marks active route; mobile drawer focus trap, body scroll lock, Escape/Close/backdrop and focus return; tablet backdrop close/navigation; footer approved links only and no placeholder links; skip link first tab stop and jump to `#main-content`.
- `holding-pages.spec.ts` (6): navigation config covers exactly `/` + 18 reserved routes; all 19 hrefs return 200 with `noindex`, one visible H1, no forms and internal-only links; holding page status/back link; inquiry pages state nothing is collected; representative holding pages do not overflow at 320/768px; unknown route returns real 404 with `noindex` and working back link.
- `site-config.spec.ts` (2): unfilled business details stay pending and never become links; guard rejects bracketed/blank values and accepts configured values.

**Responsive checks/screenshots:**
- Automated style-frame overflow checks passed at 320, 360, 390, 480, 768, 1024, 1280, 1440 and 1920px; representative holding pages checked at 320 and 768px; header height > 44px and mobile heading size > 40px asserted in the style-frame overflow test.
- Refreshed screenshots in `docs/screenshots/phase-2/`: `style-frame-desktop-top.png` (1440×900), `style-frame-desktop-full.png` (1440×6392), `style-frame-mobile-top.png` (390×844), `style-frame-mobile-full.png` (390×8705), `services-menu-open.png` (1440×900), `holding-page-desktop.png` (1440×900), `not-found-desktop.png` (1440×900), `mobile-drawer-open.png` (390×844). Desktop and mobile full pages, menu/drawer open states, holding page and 404 were visually reviewed after recapture.
- Not yet covered: Firefox/WebKit, automated axe, real 200% browser zoom, screen-reader smoke, real devices, Lighthouse/performance measurements, full-site regression with real media/content and form/API tests.

**Asset approvals/download results:** 0 media assets approved; 2 open-source fonts downloaded and verified; 35 non-font slots remain `pending_approval`. `public/media/` contains `README.md`, eight category folders with `.gitkeep`, and `fonts/{manrope.woff2,inter.woff2,OFL-Manrope.txt,OFL-Inter.txt,README.md}`. Manifest updated with font source URLs, HTTP 200, byte counts, SHA-256 hashes and OFL evidence. No photography, video, client logo, testimonial, award, press kit or OG artwork was downloaded or displayed. Style frame uses original CSS/SVG “Media pending” placeholders.

**Consent/analytics result:** no analytics, cookies, third-party embeds or tracking exist; therefore no consent banner or preference store was added. Mobile drawer, external links and font requests were checked by Playwright; no external requests were observed on `/` or the 19 linked routes.

**Remaining issues or blockers:** owner review of Phase 2 defaults; 35 media/proof slots pending approvals and releases; service/platform route confirmations; “101digital” usage; business/legal/contact/domain details; form provider/recipient/privacy/routing; launch route set (`/news`, `/privacy`, `/terms`, detail routes); draft copy sign-off; broader QA (Firefox/WebKit, axe, real 200% zoom, screen readers/devices, performance); ESLint 9 deprecation. All are recorded with IDs in root `change.md`.

**Owner decisions recorded:** Phase 2 scope approved to proceed; all working defaults remain provisional pending explicit sign-off; “101digital” remains unused publicly; Phase 3 must wait for explicit approval.

**Next step (await approval):** Phase 3 — original homepage (replacing the `noindex` style frame at `/` with approved homepage modules, responsive behaviour, honest media states and verified motion). Do not start before explicit owner approval. (Phase 3 was subsequently approved and completed; see below.)

## Phase 3 log — 26 December 2026
**Date / phase / scope:** 26 December 2026 — Phase 3: original homepage at `/` per `docs/HOMEPAGE.md`, replacing the Phase 2 visual style frame with honest illustrative sections, responsive behaviour, draft copy and verified motion. Owner approved proceeding after Phase 2 review; no inner-page templates, forms, API routes or production media were built.

**Implemented files and routes:**
- **Homepage:** `src/app/(site)/page.tsx` + `page.module.css` (7 `data-section` blocks: hero, what-we-do, selected-work, approach, services, about, closing-cta; preview strip “Phase 3 · Homepage review”; shared footer); new `src/content/home.ts` with typed draft copy for pillars, proposed platforms, illustrative concepts, process steps, proposed services, about story and beliefs.
- **Media placeholder:** `src/components/media/MediaFrame/MediaFrame.tsx` + `.module.css` gained `wide` ratio (3:2); homepage uses 6 placeholders mapped to `hero-portrait`, `hero-campaign`, `work-feature-01`, `work-feature-02`, `work-feature-03`, `capabilities-strategy`.
- **Conditional modules:** testimonials, partners and awards render only from `published` trust data (arrays empty, modules hidden); Insights section omitted with explanatory code comment; no case-study links on illustrative concepts.
- **Metadata/shell/status:** `src/app/layout.tsx` (root default title `101 Social — Creator-led influencer marketing`, homepage title `Creator-led influencer marketing`, updated description, robots still `noindex, nofollow`); `not-found.tsx`, `error.tsx`, `globals.css` comment, `src/config/{navigation,route-previews}.ts`; `RouteHoldingPage` (“Holding page · Phase 3”, “Back to the homepage”, “View the homepage”); `SiteFooter`/`SiteHeader` Phase 3 notes.
- **Tooling/tests/docs:** deleted `tests/style-frame.spec.ts` and `scripts/capture-phase-2.mjs`; added `tests/homepage.spec.ts` (5 tests) and `scripts/capture-phase-3.mjs`; `package.json` script `capture:phase-3`; updated `tests/holding-pages.spec.ts` (Phase 3 labels/link/404 copy, unknown-route example `/phase-3-unknown-route`) and `tests/shell.spec.ts` (describe label); updated `scripts/audit-media.mjs` wording, `public/media/README.md`, `public/media/fonts/README.md`; regenerated `docs/MEDIA-AUDIT.md`; added `docs/screenshots/phase-3/` (10 PNGs).
- **Built routes:** unchanged — Next.js 16.5.3 production build reports 22/22 static pages: `/` (now the draft homepage), the same 18 holding routes, `/_not-found` and `/icon.svg`. No API routes, forms, sitemap, robots, schema, detail routes, `/news`, `/privacy` or `/terms` exist; every response stays `noindex, nofollow`.

**Commands executed + actual results:**
- `npm run lint` → exit 0, no findings.
- `npm run typecheck` → exit 0, no findings.
- `npm run audit:media` → exit 0; 37 slots / downloaded 2 / pending_approval 35 / errors 0 / warnings 0; wrote `docs/MEDIA-AUDIT.md`.
- `npm run test:e2e` (first full run) → Next 16.5.3 production build compiled in 1259ms, TypeScript 7.6s, 22/22 static pages in 2.0s; Playwright Chromium **19 passed**.
- Tablet polish: process-band media capped at `28rem` from `48rem`, released to `none` at `64rem`.
- `npm run test:e2e` (final run) → compiled in 751ms, TypeScript 4.4s, 22/22 static pages in 1387ms; Playwright Chromium **19 passed (21.9s)**.
- `npm run start -- --hostname 127.0.0.1 --port 3100` + `npm run capture:phase-3` → printed `404 status: 404` and `Captured Phase 3 screenshots in docs\screenshots\phase-3`; no browser errors; server stopped afterward.

**Playwright coverage (19 passing tests):**
- `homepage.spec.ts` (5): homepage structure/honesty (title, robots, H1, preview strip, 7 sections/headings, tokens, internal CTA hrefs, 3 pillars, 3 labelled illustrative concepts with no links, proposed platforms with warning and 3 routes, 4 process steps, 6 service cards/routes, pending note, no Insights/trust modules/proof words, 6 `MediaFrame` placeholders with captions, no images/video/iframes/canvas/play buttons, no external/mailto/tel/wa links, no forms, no “101digital”, footer year and links, no external requests, no console/page errors); self-hosted Manrope/Inter with no remote font requests; WCAG AA contrast (≥4.5:1) for key hero/header/footer/process/services/platform/pending/closing pairs; Reveal with JS, no JS and reduced motion; no horizontal overflow at 320, 360, 390, 480, 768, 1024, 1280, 1440 and 1920px.
- `shell.spec.ts` (6): menus, sticky/active header, mobile drawer, tablet backdrop, footer links, skip link.
- `holding-pages.spec.ts` (6): nav config covers `/` + 18 reserved routes; all 19 hrefs return 200 with noindex, one H1, no forms, internal links; Phase 3 holding page copy/back link; inquiry pages collect nothing; 320/768 overflow; real 404 for `/phase-3-unknown-route` with homepage wording and working back link.
- `site-config.spec.ts` (2): placeholder guards and configured values.

**Responsive checks/screenshots:**
- Screenshots in `docs/screenshots/phase-3/`: `home-desktop-top.png` (1440×900), `home-desktop-full.png` (1440×8572), `home-tablet-top.png` (768×1024), `home-tablet-full.png` (768×8613), `home-mobile-top.png` (390×844), `home-mobile-full.png` (390×11447), `services-menu-open.png` (1440×900), `mobile-drawer-open.png` (390×844), `holding-page-desktop.png` (1440×900), `not-found-desktop.png` (1440×900).
- First tablet full capture was 8931px tall; after the tablet process-media cap the final capture measured 8613px. Desktop, tablet and mobile full pages plus hero tops, Services mega-menu, mobile drawer, holding page and 404 were visually reviewed.
- Not yet covered: Firefox/WebKit, automated axe, real 200% browser zoom, screen-reader smoke, real devices, Lighthouse/performance measurements, full-site regression with real content/media/form/API tests.

**Asset approvals/download results:** unchanged — 2 open-source fonts downloaded (Manrope/Inter, OFL 1.1, verified hashes); 0 media assets approved; 35 non-font slots remain `pending_approval`. Homepage uses 6 original CSS/SVG “Media pending” placeholders; no `<img>`, `<video>`, `<iframe>`, client logo or fake work. `docs/asset-manifest.json` unchanged in Phase 3.

**Remaining issues or blockers:** owner review/sign-off of Phase 3 homepage copy and layout (D-09) and Phase 2 working defaults; 35 media/proof slots pending approvals and releases; service/platform route confirmations; “101digital” usage; business/legal/contact/domain details; form provider/recipient/privacy/routing; launch route set; Insights content; broader QA (Firefox/WebKit, axe, real zoom, screen readers/devices, performance); ESLint 9 deprecation. All tracked with IDs in root `change.md`.

**Owner decisions recorded:** Phase 3 scope approved to proceed after Phase 2 review; all working defaults remain provisional pending explicit sign-off; “101digital” remains unused publicly; trust/Insights stay omitted while data is empty; Phase 4 must wait for explicit approval.

**Next step (await approval):** Phase 4 — proposed reusable service, platform and About page templates with original draft content, subject to confirmation of which offerings/routes are real. Do not start before explicit owner approval.

## Phase log template
Date / phase / scope:
- Implemented files and routes:
- Commands executed + exact results:
- Responsive checks/screenshots:
- Asset approvals/download results:
- Remaining issues or blockers:
- Owner decisions:
- Next step (await approval):
