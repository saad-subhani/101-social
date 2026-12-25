# 101 Social — Next.js website implementation pack

- **Brand:** 101 Social
- **Reference:** https://hireinfluence.com/ (functional/creative reference only; no source, copy, clients or media reused)
- **Purpose:** Build a premium, original influencer marketing agency website connecting creators and brands, with comparable navigation, portfolio, service discovery and campaign-inquiry functionality.

## Start here
This folder began as the project specification and now also records implementation status, decisions and test evidence. Follow the owner's 10-phase sequence one phase at a time, with explicit approval between phases. The owner's latest instructions take precedence where documents differ.

| File | Purpose |
|---|---|
| SYSTEM-PROMPT.md | Central instructions and baseline delivery phases |
| INSPECTION.md | Reference architecture, live browser findings and what not to copy |
| DESIGN-SYSTEM.md | Proposed 101 Social visual language (owner approval pending) |
| HOMEPAGE.md | Section-by-section home specification |
| PAGES.md | Intended routes, inner page modules and content |
| ROUTE-MATRIX.md | Current/planned route status, data sources and publication rules |
| ANIMATIONS.md | Responsive motion and interactions |
| ARCHITECTURE.md | Next.js structure, pinned versions and content model |
| FORMS.md | Brand/creator/press inquiry workflows and validation |
| ASSETS.md | Media acquisition, local storage, rights and optimization |
| asset-manifest.json | 37 proposed media slots; all currently `pending_approval` |
| SEO.md | Technical SEO, accessibility, deployment requirements |
| QA.md | Verification, responsive and release acceptance criteria |
| NOTES.md | Brand placeholders, owner decisions and open questions |
| REMAINING_ISSUES.md | Backlog, Phase 1 log and approval gates |
| PHASE-LOG.md | Completed-phase record with exact commands, screenshots and results |
| screenshots/phase-1/ | 101 Social foundation preview captures (desktop, mobile, 404) |

## Current status — 25 December 2026
- **Phase 1 complete, awaiting owner review.** A production-buildable Next.js foundation exists with a temporary `noindex, nofollow` preview at `/`. It is **not** the public homepage.
- **Checks passed:** `npm run lint`, `npm run typecheck`, `npm run test:e2e` (Next 16.5.3 build plus 5 Playwright Chromium tests, 7.2s) and `npm ls --all` (clean peer tree).
- **Media:** no production media downloaded; all 37 manifest slots remain `pending_approval`. `public/media/` contains only folder placeholders and a policy README.
- **Reference research:** 10 public pages plus navigation, hero/reel, work hover and motion were inspected live in headless Chromium on 25 December 2026; findings are in `INSPECTION.md`.
- **Next:** owner review of Phase 1, then approval to start Phase 2 (full visual style frame and asset preparation). Do not start later phases without approval.

## Quick handoff
1. Read `SYSTEM-PROMPT.md`, `NOTES.md`, `REMAINING_ISSUES.md` and `PHASE-LOG.md` before continuing.
2. Approve the prior phase and confirm open business/media decisions before each next phase.
3. Supply real company details, licensed media, service coverage and portfolio evidence before release.
