# 101 Social — Next.js website implementation pack

- **Brand:** 101 Social
- **Reference:** https://hireinfluence.com/ (functional/creative reference only; no source, copy, clients or media reused)
- **Purpose:** Build a premium, original influencer marketing agency website connecting creators and brands, with comparable navigation, portfolio, service discovery and campaign-inquiry functionality.

## Start here
This folder began as the project specification and now also records implementation status, decisions and test evidence. Follow the owner's 10-phase sequence one phase at a time, with explicit approval between phases. The owner's latest instructions take precedence where documents differ. The working change log and open decisions are in [`../change.md`](../change.md).

| File | Purpose |
|---|---|
| SYSTEM-PROMPT.md | Central instructions and baseline delivery phases |
| INSPECTION.md | Reference architecture, live browser findings and what not to copy |
| DESIGN-SYSTEM.md | Proposed 101 Social visual language; Phase 2 working defaults applied to the Phase 3 homepage and Phase 4 templates, owner sign-off pending |
| HOMEPAGE.md | Section-by-section home specification with Phase 3 implementation notes |
| PAGES.md | Intended routes, inner page modules and content (Phase 4 templates noted) |
| ROUTE-MATRIX.md | Current Phase 4 route status, planned routes, data sources and publication rules |
| ANIMATIONS.md | Responsive motion and interactions, including Phase 3–4 implementation notes |
| ARCHITECTURE.md | Next.js structure, pinned versions and content model |
| FORMS.md | Brand/creator/press inquiry workflows and validation (no forms built yet) |
| ASSETS.md | Media acquisition, local storage, rights and optimization |
| asset-manifest.json | 37 slots: 2 downloaded OFL fonts, 35 `pending_approval` |
| MEDIA-AUDIT.md | Generated audit of manifest statuses, font hashes/licenses and pending media |
| SEO.md | Technical SEO, accessibility, deployment requirements and current Phase 4 indexing state |
| QA.md | Verification, responsive and release acceptance criteria |
| NOTES.md | Brand placeholders, owner decisions and Phase 1–4 working decisions |
| REMAINING_ISSUES.md | Backlog, Phase 1–4 logs and approval gates |
| PHASE-LOG.md | Completed-phase record with exact commands, screenshots and results |
| screenshots/phase-1/ | 101 Social foundation preview captures (desktop, mobile, 404) |
| screenshots/phase-2/ | Visual style frame, menus, holding page and 404 captures (8 PNGs) |
| screenshots/phase-3/ | Draft homepage, menus, holding page and 404 captures (10 PNGs) |
| screenshots/phase-4/ | Services hub, service/platform/About drafts, menus, holding page and 404 captures (23 PNGs) |

## Current status — 26 December 2026
- **Phase 4 complete, awaiting owner review.** The `noindex, nofollow` preview contains the Phase 3 draft homepage, a Phase 4 services hub, eight draft service pages, three draft platform pages and a draft About page, rendered from typed draft content in `src/content/{services,platforms,about}.ts` through four reusable templates inside the shared responsive shell. `/work`, `/insights`, `/contact`, `/creators` and `/press` remain five honest holding pages. All copy is provisional and labelled as draft/proposed.
- **Checks passed:** `npm run lint`, `npm run typecheck`, `npm run test:e2e` (Next 16.5.3 production build, 22/22 static pages, **25 Playwright Chromium tests passed in 23.1s** on the final run), `npm run audit:media` (37 slots, 2 downloaded, 35 pending, 0 errors, 0 warnings) and `npm run capture:phase-4` (23 screenshots, 404 status verified, no browser errors). The first full e2e run had one test-only assertion mismatch (24 passed / 1 failed); the assertion was corrected and the suite re-run with no app code change.
- **Fonts and media:** Manrope (headings) and Inter (body) are self-hosted with `next/font/local` from verified OFL 1.1 files under `public/media/fonts/`; no remote font requests. No photography, video, logo, client or OG media is downloaded or displayed; all 35 non-font manifest slots remain `pending_approval`. Built pages use 19 original CSS/SVG “Media pending” placeholders (6 homepage, 13 Phase 4 — one per page); homepage work items are labelled illustrative capability concepts, not client cases.
- **Consent and indexing:** no analytics, cookies, third-party embeds or consent banner exist in Phase 4. Every route is `noindex, nofollow`; no forms, API routes, sitemap, robots file, canonicals, Open Graph images or structured data are built yet.
- **Reference research:** 10 public pages plus navigation, hero/reel, work hover and motion were inspected live in headless Chromium on 25 December 2026; findings are in `INSPECTION.md`.
- **Next:** owner review of Phase 4 and decisions in [`../change.md`](../change.md), then explicit approval for Phase 5. Do not start later phases without approval.

## Quick handoff
1. Read `SYSTEM-PROMPT.md`, `NOTES.md`, `REMAINING_ISSUES.md`, `PHASE-LOG.md` and `../change.md` before continuing.
2. Approve the prior phase and confirm open business/media decisions before each next phase.
3. Supply real company details, licensed media, confirmed service coverage and verified portfolio/trust evidence before release.
4. Keep all routes `noindex, nofollow` and all placeholder config out of public links/schema until the owner approves launch details.
