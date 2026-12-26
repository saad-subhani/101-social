# QA and acceptance checklist

Record actual outcomes in REMAINING_ISSUES.md and PHASE-LOG.md.

## Current status (26 December 2026, end of Phase 4)

Phase 4 passed `npm run lint`, `npm run typecheck`, `npm run build` / `npm run test:e2e` (Next.js 16.5.3 production build, 22/22 static pages, **25 Playwright Chromium tests in 23.1s** on the final run), `npm run audit:media` (37 slots / 2 downloaded fonts / 35 pending / 0 errors / 0 warnings) and `npm run capture:phase-4` (23 screenshots; unknown route returned HTTP 404; no browser errors). The first full e2e run had 24 passed / 1 failed due to a hub test assertion mismatch; only the test assertion was corrected before the final run. All 13 Phase 4 draft routes are overflow-checked at 320px and 768px, five representative routes are also checked at 360, 390, 480, 1024, 1280, 1440 and 1920px, the homepage is checked at nine widths and the five remaining holding pages at 320/768px. Screenshots and actual dimensions are recorded in `docs/PHASE-LOG.md` and root `change.md`.

**Not yet run:** Firefox, WebKit, automated axe scans, real 200% browser zoom, screen-reader smoke, real-device testing, Lighthouse/performance measurements, full-site responsive regression with real content/media, form/API tests, deployment smoke tests. The checklist below applies as later phases are built; no claims are made for untested coverage.

## Visual / responsive
Test home and all representative templates at 320, 360, 390, 480, 768, 1024, 1280, 1440, 1920px; portrait and landscape where relevant. Browser coverage Chromium, Firefox, WebKit. Check:
- No horizontal document overflow or text clipping, including long titles and 200% zoom.
- Header, menus, focus order, active nav and footer align; no jump on route transitions.
- Responsive crops preserve subject; no layout shift, broken image or low contrast.
- Mobile touch areas >=44px, forms usable with keyboard, no obscured submit or layout overlap.
- Design distinct from reference, consistent across page types, visually premium and cohesive.

Phase 4 coverage: services hub, all 8 service pages, all 3 platform pages and About render one template each with expected section headings/counts, breadcrumbs, one 4:5 “Media pending” placeholder mapped to a `pending_approval` manifest slot, no `<img>/<video>/<iframe>/<canvas>`, no play controls, no forms, no external/contact links and no “101digital”; hub shows 3 groups, 8 service cards, 3 models, 3 platform cards, FAQs and closing CTA; service pages show outcomes, inclusions, 4 process steps, related-work empty state linking `/work`, FAQs and closing CTA; platform pages show a visible non-affiliation disclaimer, formats, considerations, related service links, FAQs and closing CTA; About shows purpose/statement, 3 beliefs, 4 approach steps, 3 differentiators, pending team status, hidden empty trust modules and no fabricated proof phrases; overflow at 320/768px on all 13 draft routes and at 360–1920px on 5 representative routes; 5 holding pages keep the Phase 4 label and collect nothing; 404 wording updated; homepage checks still pass.

Phase 3 coverage (unchanged): homepage overflow at nine widths (320–1920px) with heading size > 40px and header height > 44px; 3 labelled illustrative concepts with no links; 6 “Media pending” placeholders; no images/video/play controls/forms/external links; hidden trust modules and omitted Insights; computed contrast pairs for hero, header CTA, footer, dark process band, services, platform links, pending note and closing; self-hosted fonts with no remote requests; Reveal with JS, no-JS and reduced-motion. Earlier Phase 2 shell checks still pass. Firefox/WebKit, axe, real zoom and full media layouts remain open.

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

Phase 4 coverage: all 19 linked routes (home, 13 Phase 4 drafts, 5 holding pages) return 200 with `noindex`/`nofollow`, one visible H1, no forms, no unapproved media and only internal links; the “Holding page · Phase 4” label and back link appear only on the 5 holding routes, whose inquiry pages still collect nothing; `/work` explains its archive status; unknown route `/phase-4-unknown-route` returns a real 404 with updated wording and a working way back; draft-page content links stay within built routes; desktop Services/Contact menus support click, Escape (focus returns), outside click and route change; mobile drawer traps focus, locks scroll, closes via Escape/backdrop/Close and restores focus; skip link is the first tab stop; footer omits placeholder links; reduced motion/no-JS reveal stays visible; self-hosted fonts load locally with no remote font requests; Phase 4 pages make no external requests and have no console/page errors. FAQs are static cards; there is no showreel, filters, form or API route yet.

Phase 3 coverage (unchanged): homepage structure/honesty, contrast, fonts, reveal and overflow checks above.

## Automated commands
```bash
npm ci
npm run lint
npm run typecheck
npm run test:e2e
npm run build
npm run audit:media
# with a production server running on 127.0.0.1:3100:
npm run capture:phase-4
```
`npm run test:e2e` builds the production bundle and runs Playwright against `next start` on `127.0.0.1:3100`. Use axe accessibility integration and manual checks. Save screenshots of home top and full page, nav overlay, work, services detail and inquiry states. Use project screenshots as baselines (Phase 4 captures are in `docs/screenshots/phase-4/`; Phase 3 and Phase 2 captures remain in `docs/screenshots/phase-3/` and `docs/screenshots/phase-2/` as history); do not target pixel matching the reference site.

## Approval gates
1. Architecture and proposed visual identity approved (Phase 2/3 working defaults await owner sign-off; see `change.md`).
2. Media licenses and service coverage approved (35 media slots and proposed offerings remain pending).
3. Homepage copy/layout and inner page responsiveness approved (Phase 3 homepage and Phase 4 service/platform/About templates are drafts pending owner approval; remaining pages are later phases).
4. Real case studies, metrics and testimonials verified or withheld.
5. Actual contact information, domain, form routing and legal content provided.
6. Production build and public staging verified, then release approval.
