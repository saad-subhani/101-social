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
| DESIGN-SYSTEM.md | Proposed 101 Social visual language; Phase 2 working defaults applied to the Phase 3 homepage, owner sign-off pending |
| HOMEPAGE.md | Section-by-section home specification with Phase 3 implementation notes |
| PAGES.md | Intended routes, inner page modules and content |
| ROUTE-MATRIX.md | Current Phase 3 route status, planned routes, data sources and publication rules |
| ANIMATIONS.md | Responsive motion and interactions, including Phase 3 implementation notes |
| ARCHITECTURE.md | Next.js structure, pinned versions and content model |
| FORMS.md | Brand/creator/press inquiry workflows and validation (no forms built yet) |
| ASSETS.md | Media acquisition, local storage, rights and optimization |
| asset-manifest.json | 37 slots: 2 downloaded OFL fonts, 35 `pending_approval` |
| MEDIA-AUDIT.md | Generated audit of manifest statuses, font hashes/licenses and pending media |
| SEO.md | Technical SEO, accessibility, deployment requirements and current Phase 3 indexing state |
| QA.md | Verification, responsive and release acceptance criteria |
| NOTES.md | Brand placeholders, owner decisions and Phase 1–3 working decisions |
| REMAINING_ISSUES.md | Backlog, Phase 1–3 logs and approval gates |
| PHASE-LOG.md | Completed-phase record with exact commands, screenshots and results |
| screenshots/phase-1/ | 101 Social foundation preview captures (desktop, mobile, 404) |
| screenshots/phase-2/ | Visual style frame, menus, holding page and 404 captures (8 PNGs) |
| screenshots/phase-3/ | Draft homepage, menus, holding page and 404 captures (10 PNGs) |

## Current status — 26 December 2026
- **Phase 3 complete, awaiting owner review.** `/` is now an original, `noindex, nofollow` draft homepage built from `docs/HOMEPAGE.md`, inside the shared responsive shell (skip link, header, accessible desktop menus, mobile drawer, footer) with 18 honest holding pages for the proposed routes. Homepage copy, service cards and platform focus are provisional and labelled as such.
- **Checks passed:** `npm run lint`, `npm run typecheck`, `npm run test:e2e` (Next 16.5.3 production build, 22/22 static pages, **19 Playwright Chromium tests in 21.9s**), `npm run audit:media` (37 slots, 2 downloaded, 35 pending, 0 errors, 0 warnings) and `npm run capture:phase-3` (10 screenshots, 404 status verified, no browser errors).
- **Fonts and media:** Manrope (headings) and Inter (body) are self-hosted with `next/font/local` from verified OFL 1.1 files under `public/media/fonts/`; no remote font requests. No photography, video, logo, client or OG media is downloaded or displayed; all 35 non-font manifest slots remain `pending_approval`. The homepage and holding pages use original CSS/SVG “Media pending” placeholders; homepage work items are labelled illustrative capability concepts, not client cases.
- **Consent and indexing:** no analytics, cookies, third-party embeds or consent banner exist in Phase 3. Every route is `noindex, nofollow`; no forms, API routes, sitemap, robots file, canonicals, Open Graph images or structured data are built yet.
- **Reference research:** 10 public pages plus navigation, hero/reel, work hover and motion were inspected live in headless Chromium on 25 December 2026; findings are in `INSPECTION.md`.
- **Next:** owner review of Phase 3 and decisions in [`../change.md`](../change.md), then explicit approval for Phase 4. Do not start later phases without approval.

## Quick handoff
1. Read `SYSTEM-PROMPT.md`, `NOTES.md`, `REMAINING_ISSUES.md`, `PHASE-LOG.md` and `../change.md` before continuing.
2. Approve the prior phase and confirm open business/media decisions before each next phase.
3. Supply real company details, licensed media, confirmed service coverage and verified portfolio/trust evidence before release.
4. Keep all routes `noindex, nofollow` and all placeholder config out of public links/schema until the owner approves launch details.
