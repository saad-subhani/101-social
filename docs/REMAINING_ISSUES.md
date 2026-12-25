# Implementation backlog — 101 Social

Last updated: 25 December 2026 after Phase 1. Phase 1 is complete and awaiting owner review; later phases have not started.

| Task | Status | Required action |
|---|---|---|
| Existing docs pack reviewed | Done | All 15 files in `docs/` read; owner's 10-phase sequence applied over the 8-phase table |
| Public reference page research | Done for Phase 1 | 10 pages plus menus, hero/reel, work and motion observed live in Chromium on 25 Dec 2026; see `INSPECTION.md` |
| Original visual system | Proposed; foundation preview exists | Owner review of palette/type/logo direction; build and approve full style frame in Phase 2 |
| Next.js scaffold | Done (Phase 1) | Pinned Next 16.5.3 / React 19.3.1 / TypeScript 6.0.3; build, lint, typecheck and 5 e2e tests pass |
| Asset inventory | Done (proposed slots; manifest unchanged) | 37 slots all `pending_approval`; owner confirm owned vs licensed media and approvals before download |
| Actual media download | Pending; none downloaded | Download only individually authorized assets with recorded source, rights, hash and dimensions |
| Global navigation/footer | Pending | Implement shared shell, menus and accessible mobile overlay after style frame |
| Homepage | Pending | `/` is a noindex foundation preview only; build the approved original homepage modules |
| Inner routes | Pending | Confirm service/platform offerings; build templates per `ROUTE-MATRIX.md`; unknown routes already return real 404 |
| Work and trust data | Blocked on content | Obtain verified case studies, metrics evidence, permissioned media, testimonials, partners and awards; trust arrays intentionally empty |
| Insights and news | Pending content | Original publishable entries only; meaningful empty states |
| Contact/creator/press flows | Pending | Implement server validation and recipient/provider routing; forms not built in Phase 1 |
| Business config | Pending owner | Replace placeholders in `src/config/site.ts`; clarify “101digital” relationship and approved usage |
| SEO and legal | Pending | Real origin, privacy/terms approval, indexing/robots/sitemap/schema at launch; root is currently `noindex, nofollow` |
| Visual/functional QA | Phase 1 checks passed for preview; full QA pending | Chromium preview checked at 9 widths; Firefox/WebKit, axe, 200% zoom, full-site regression still required |
| Dependency maintenance | Open upstream limitation | ESLint 9.39.5 is clean with `eslint-config-next@16.5.3` but prints a deprecation notice; revisit once `eslint-config-next` supports ESLint 10 without invalid peer ranges |
| Production release | Not started | Complete approvals, deployment and real delivery smoke tests |

## Phase 1 log — 25 December 2026
**Date / phase / scope:** 25 December 2026 — Phase 1: docs review, live reference inspection, Next.js scaffold, foundational tokens/config/types/asset slots, route matrix, foundation preview and evidence. (Owner's 10-phase sequence; full visual style frame/assets belong to Phase 2.)

**Implemented files and routes:**
- `src/app/`: `layout.tsx`, `page.tsx`, `page.module.css`, `globals.css`, `not-found.tsx`, `error.tsx`, `status.module.css`, provisional `icon.svg`.
- `src/config/site.ts`, `src/content/trust.ts`, `src/types/content.ts`.
- `public/media/README.md` plus 9 empty category directories with `.gitkeep`.
- `tests/foundation.spec.ts`, `tests/site-config.spec.ts`.
- Root config/docs: `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `playwright.config.ts`, `.gitignore`, `.env.example`, `README.md`; new `docs/ROUTE-MATRIX.md`, `docs/PHASE-LOG.md`, `docs/screenshots/phase-1/`.
- Built routes: `/` (static preview, 200), `/_not-found` (Next internal, 404 UI), `/icon.svg` (static provisional icon). All other planned routes are unimplemented and resolve to 404.

**Commands executed + actual results:**
- `npm ls --all --parseable` → exit 0, no invalid/missing peers.
- `npm run lint` → exit 0, no findings.
- `npm run typecheck` → exit 0, no findings.
- `npm run test:e2e` → Next 16.5.3 production build succeeded (4/4 static pages), Playwright Chromium: **5 passed (7.2s)**.
- `npx playwright install chromium` → installed Playwright Chromium 1260 / Chrome for Testing 161.0.8219.4 for `@playwright/test@1.66.1`.
- Resolved ESLint peer conflict: switched from ESLint 10.17.0 to 9.39.5; cleaner tree, deprecation notice noted above.

**Responsive checks/screenshots:**
- Automated overflow checks passed at 320, 360, 390, 480, 768, 1024, 1280, 1440 and 1920 px (Chromium production build).
- Manual preview checks at 1440 and 390 px: no console/page errors, no failed requests, `scrollWidth === clientWidth`; 768 px full page and 320 px top captures reviewed.
- 404 returns HTTP 404, one H1, noindex and working link to `/`. Reduced-motion emulation set the 404 action transition duration to `1e-05s`.
- Screenshots in `docs/screenshots/phase-1/`: `foundation-desktop-top.png` (1440×900), `foundation-desktop-full.png` (1440×3601), `foundation-mobile-top.png` (390×844), `foundation-mobile-full.png` (390×5245), `not-found-desktop.png` (1440×900).
- Not yet covered: Firefox/WebKit, axe, real 200% browser zoom, full-site responsive QA.

**Asset approvals/download results:** 0 approved, 0 downloaded. All 37 slots in `docs/asset-manifest.json` remain `pending_approval`; manifest unchanged. `public/media/` has no production media. Provisional favicon and CSS specimens are original project code, not approved brand assets.

**Remaining issues or blockers:** owner has not approved final style frame, services/platform coverage, media source model, logo/brand guidelines, contact/legal details or “101digital” usage; forms/transport need later decisions; ESLint 9 deprecation tracked above.

**Owner decisions:** Phase 1 scope approved; original code/classes required; “101digital” may be mentioned where needed but its relationship is unspecified and not used publicly yet; owner's 10-phase plan takes precedence.

**Next step (await approval):** Phase 2 — full visual style frame and asset preparation. Wait for explicit owner approval before starting.

## Phase log template
Date / phase / scope:
- Implemented files and routes:
- Commands executed + exact results:
- Responsive checks/screenshots:
- Asset approvals/download results:
- Remaining issues or blockers:
- Owner decisions:
- Next step (await approval):
