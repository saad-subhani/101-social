# QA and acceptance checklist

Record actual outcomes in REMAINING_ISSUES.md and PHASE-LOG.md.

## Current status (26 December 2026, end of Phase 5)

Phase 5 passed `npm run lint`, `npm run typecheck`, `npm run build` / `npm run test:e2e` (Next.js 16.5.3 production build, 26 page routes, **35 Playwright Chromium tests in 33.7s** on the final run), `npm run audit:media` (37 slots / 2 downloaded fonts / 35 pending / 0 errors / 0 warnings) and `npm run capture:phase-5` (30 screenshots; draft work detail returned HTTP 404; no browser errors). Representative Phase 5 routes are overflow-checked at 320, 768, 390, 1024, 1440 and 1920px; Phase 4 coverage remains at 320/768px on all 13 routes and 360–1920px on five representative routes; the homepage is checked at nine widths and the three remaining holding pages at 320/768px. Screenshots and actual dimensions are recorded in `docs/PHASE-LOG.md` and root `change.md`.

**Not yet run:** Firefox, WebKit, automated axe scans, real 200% browser zoom, screen-reader smoke, real-device testing, Lighthouse/performance measurements, full-site responsive regression with real content/media, form/API tests, deployment smoke tests. The checklist below applies as later phases are built; no claims are made for untested coverage.

## Visual / responsive
Test home and all representative templates at 320, 360, 390, 480, 768, 1024, 1280, 1440, 1920px; portrait and landscape where relevant. Browser coverage Chromium, Firefox, WebKit. Check:
- No horizontal document overflow or text clipping, including long titles and 200% zoom.
- Header, menus, focus order, active nav and footer align; no jump on route transitions.
- Responsive crops preserve subject; no layout shift, broken image or low contrast.
- Mobile touch areas >=44px, forms usable with keyboard, no obscured submit or layout overlap.
- Design distinct from reference, consistent across page types, visually premium and cohesive.

Phase 5 coverage: Work archive renders only the three published illustrative concepts with a derived category filter and fallback for invalid/unknown/differently-cased/draft-only values, filtered and empty states, honesty note, three card placeholders and internal links; each case-study detail renders the illustrative disclaimer, objective/approach, numbered execution list, deliverables, two gallery placeholders, a 16:9 reel-art video placeholder, related concept cards, six placeholders total and no client/metric/blockquote; draft and unknown work slugs return real HTTP 404 with `noindex` and no leaked copy; Insights index renders three original article cards with “Original article”, “Author and date unset until verified”, no `<time>`, derived filters/counts, three cover placeholders, a contextual `/news` cross-link (while `/news` is absent from header/footer) and fallback for invalid/draft-only categories; each article detail renders the unset-metadata note, cover + two related placeholders, “In short” key points, structured sections, draft note and related cards with no byline/date text; draft and unknown article slugs return real 404 with `noindex`; News renders count `00`, no invented updates and a meaningful empty state linking `/insights` and `/press`; no-JavaScript runs confirm server-rendered filters and empty states remain meaningful; five representative Phase 5 routes overflow-check at 320/768px and five at 390, 1024, 1440 and 1920px; all 19 linked routes stay 200/noindex with three remaining Phase 5 holding pages; three Phase 5 holding-page label/404 checks updated; 30 Phase 5 screenshots captured/reviewed.

Phase 4 coverage: services hub, all 8 service pages, all 3 platform pages and About render one template each with expected section headings/counts, breadcrumbs, one 4:5 “Media pending” placeholder mapped to a `pending_approval` manifest slot, no `<img>/<video>/<iframe>/<canvas>`, no play controls, no forms, no external/contact links and no “101digital”; hub shows 3 groups, 8 service cards, 3 models, 3 platform cards, FAQs and closing CTA; service pages show outcomes, inclusions, 4 process steps, related-work empty state linking `/work`, FAQs and closing CTA; platform pages show a visible non-affiliation disclaimer, formats, considerations, related service links, FAQs and closing CTA; About shows purpose/statement, 3 beliefs, 4 approach steps, 3 differentiators, pending team status, hidden empty trust modules and no fabricated proof phrases; overflow at 320/768px on all 13 draft routes and at 360–1920px on 5 representative routes; 13 Phase 4 templates keep their Phase 4 labels and collect nothing; 404 wording updated; homepage checks still pass.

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

Phase 5 coverage: all 19 linked routes (home, 13 Phase 4 drafts, `/work`, `/insights`, 3 holding pages) return 200 with `noindex`/`nofollow`, one visible H1, no forms, no unapproved media and only internal links; detail routes (`/work/*` and `/insights/*`) are reached through cards/related links and generated for published entries only, with draft/unknown slugs returning real 404; the “Holding page · Phase 5” label and back link appear only on the three remaining holding routes (`/contact`, `/creators`, `/press`), which still collect nothing; server-rendered category filters work with JavaScript disabled and invalid values fall back to all; News stays outside header/footer navigation and renders its empty state; unknown route `/phase-5-unknown-route` returns a real 404 with updated wording and a working way back; draft routes keep their content links within built routes and make no external requests; desktop Services/Contact menus and mobile drawer/keyboard/skip-link checks remain green; no console/page errors. No showreel, form or API route exists yet.

Phase 4 coverage (unchanged): desktop Services/Contact menus support click, Escape (focus returns), outside click and route change; mobile drawer traps focus, locks scroll, closes via Escape/backdrop/Close and restores focus; skip link is the first tab stop; footer omits placeholder links; reduced motion/no-JS reveal stays visible; self-hosted fonts load locally with no remote font requests; Phase 4 pages make no external requests and have no console/page errors. FAQs are static cards.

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
npm run capture:phase-5
```
`npm run test:e2e` builds the production bundle and runs Playwright against `next start` on `127.0.0.1:3100`. Use axe accessibility integration and manual checks. Save screenshots of home top and full page, nav overlay, work, services detail and inquiry states. Use project screenshots as baselines (Phase 5 captures are in `docs/screenshots/phase-5/`; Phase 4, Phase 3 and Phase 2 captures remain in `docs/screenshots/phase-4/`, `docs/screenshots/phase-3/` and `docs/screenshots/phase-2/` as history); do not target pixel matching the reference site.

## Approval gates
1. Architecture and proposed visual identity approved (Phase 2/3 working defaults await owner sign-off; see `change.md`).
2. Media licenses and service coverage approved (35 media slots and proposed offerings remain pending).
3. Homepage copy/layout and inner page responsiveness approved (Phase 3 homepage, Phase 4 service/platform/About templates and Phase 5 Work/Insights/News drafts are pending owner approval; inquiry pages remain later phases).
4. Real case studies, metrics and testimonials verified or withheld.
5. Actual contact information, domain, form routing and legal content provided.
6. Production build and public staging verified, then release approval.
