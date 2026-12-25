# QA and acceptance checklist

Record actual outcomes in REMAINING_ISSUES.md and PHASE-LOG.md.

## Current status (26 December 2026, end of Phase 2)

Phase 2 passed `npm run lint`, `npm run typecheck`, `npm run build` / `npm run test:e2e` (Next.js 16.5.3 production build, 22/22 static pages, **19 Playwright Chromium tests in 37.6s**), `npm run audit:media` (37 slots / 2 downloaded fonts / 35 pending / 0 errors / 0 warnings) and `npm run capture:phase-2` (8 screenshots; unknown route returned HTTP 404; no browser errors). The style frame is overflow-checked at 320, 360, 390, 480, 768, 1024, 1280, 1440 and 1920px; representative holding pages are checked at 320px and 768px. Screenshots and actual dimensions are recorded in `docs/PHASE-LOG.md` and root `change.md`.

**Not yet run:** Firefox, WebKit, automated axe scans, real 200% browser zoom, screen-reader smoke, real-device testing, Lighthouse/performance measurements, full-site responsive regression with real content/media, form/API tests, deployment smoke tests. The checklist below applies as later phases are built; no claims are made for untested coverage.

## Visual / responsive
Test home and all representative templates at 320, 360, 390, 480, 768, 1024, 1280, 1440, 1920px; portrait and landscape where relevant. Browser coverage Chromium, Firefox, WebKit. Check:
- No horizontal document overflow or text clipping, including long titles and 200% zoom.
- Header, menus, focus order, active nav and footer align; no jump on route transitions.
- Responsive crops preserve subject; no layout shift, broken image or low contrast.
- Mobile touch areas >=44px, forms usable with keyboard, no obscured submit or layout overlap.
- Design distinct from reference, consistent across page types, visually premium and cohesive.

Phase 2 coverage: style-frame overflow at nine widths and header height > 44px; header/menu/drawer keyboard checks at desktop and 390px/tablet; contrast pairs computed in Chromium; refreshed screenshots reviewed. Firefox/WebKit, axe, real zoom and full media layouts remain open.

## Functionality (Playwright)
- All published routes resolve expected status; 404 for unknown/draft slugs; header/footer links navigate to correct internal destinations.
- Mobile nav toggles, Escape/backdrop closes, focus restored and scrolling unlocked; desktop disclosure keyboard interaction.
- Showreel only renders for approved local media; play/pause/close work; no autoplay audio or lingering playback.
- Work/insights filters update results and show sensible empty states; detail links lead to actual published content.
- FAQs expand/collapse; anchor links land at correct content.
- Form validation front/back, step navigation, invalid inputs, server errors, rate limit, valid submission (mock on tests), staging verified actual delivery, no duplicate request.
- Reduced motion preference respected, no unhandled console or page errors, no hydration warnings.
- Asset manifest integrity: every rendered local asset exists, correct type/dimensions, approved license; check content for unintended third-party brand names/claims.
- No placeholder contact links or fake client/testimonial content on production.

Phase 2 coverage: all 19 linked routes return 200 with `noindex`, one visible H1, no forms and only internal links; holding pages explain status and collect nothing; unknown route returns a real 404 with a working way back; desktop Services/Contact menus support click, Escape (focus returns), outside click and route change; mobile drawer traps focus, locks scroll, closes via Escape/backdrop/Close and restores focus; skip link is the first tab stop; footer omits placeholder links; reduced motion/no-JS reveal stays visible; self-hosted fonts load locally with no remote font requests. No showreel, filters, FAQs, forms or API routes exist yet.

## Automated commands
```bash
npm ci
npm run lint
npm run typecheck
npm run test:e2e
npm run build
npm run audit:media
# with a production server running on 127.0.0.1:3100:
npm run capture:phase-2
```
`npm run test:e2e` builds the production bundle and runs Playwright against `next start` on `127.0.0.1:3100`. Use axe accessibility integration and manual checks. Save screenshots of home top and full page, nav overlay, work, services detail and inquiry states. Use project screenshots as baselines (Phase 2 captures are in `docs/screenshots/phase-2/`); do not target pixel matching the reference site.

## Approval gates
1. Architecture and proposed visual identity approved (Phase 2 working defaults await owner sign-off; see `change.md`).
2. Media licenses and service coverage approved (35 media slots and proposed offerings remain pending).
3. Home and inner page responsiveness approved (real homepage/inner templates are later phases).
4. Real case studies, metrics and testimonials verified or withheld.
5. Actual contact information, domain, form routing and legal content provided.
6. Production build and public staging verified, then release approval.
