# QA and acceptance checklist

Record actual outcomes in REMAINING_ISSUES.md and PHASE-LOG.md. Current status (25 December 2026): Phase 1 preview passed lint, strict typecheck, production build, 5 Playwright Chromium tests and overflow checks at 320–1920 px. Full-site, Firefox/WebKit, axe, 200% zoom and interaction QA have not been run yet; the checklist below applies as later phases are built.

## Visual / responsive
Test home and all representative templates at 320, 360, 390, 480, 768, 1024, 1280, 1440, 1920px; portrait and landscape where relevant. Browser coverage Chromium, Firefox, WebKit. Check:
- No horizontal document overflow or text clipping, including long titles and 200% zoom.
- Header, menus, focus order, active nav and footer align; no jump on route transitions.
- Responsive crops preserve subject; no layout shift, broken image or low contrast.
- Mobile touch areas >=44px, forms usable with keyboard, no obscured submit or layout overlap.
- Design distinct from reference, consistent across page types, visually premium and cohesive.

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

## Automated commands
npm ci, npm run lint, npm run typecheck, npm run test:e2e, npm run build. Use axe accessibility integration and manual checks. Save screenshots of home top and full page, nav overlay, work, services detail and inquiry states. Use project screenshots as baselines; do not target pixel matching the reference site.

## Approval gates
1. Architecture and proposed visual identity approved.
2. Media licenses and service coverage approved.
3. Home and inner page responsiveness approved.
4. Real case studies, metrics and testimonials verified or withheld.
5. Actual contact information, domain, form routing and legal content provided.
6. Production build and public staging verified, then release approval.
