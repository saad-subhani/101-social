# SEO, accessibility and deployment

**Phase 5 state (26 December 2026):** 26 page routes exist with `noindex, nofollow` via root metadata (`title.default: "101 Social — Creator-led influencer marketing"`, title template `%s | 101 Social`; homepage title `Creator-led influencer marketing`). `/` is the Phase 3 original draft homepage; 13 routes are Phase 4 draft templates (`/services`, eight `/services/*` pages, three `/platforms/*` pages and `/about`) built from `src/content/{services,platforms,about}.ts`; 11 routes are Phase 5 draft templates for Work, Insights and News built from `src/content/{work,insights,news}.ts` — `/work` and `/insights` are dynamic Server Components (`ƒ`) with server-rendered `?category=` filters whose categories derive only from visible published items and whose invalid/unknown/draft-only values fall back to all items; `/work/[slug]` and `/insights/[slug]` are statically generated for published entries only with `generateStaticParams` + `dynamicParams = false` and return real 404s for draft/unknown slugs; `/news` is static and renders a meaningful empty state. `/contact`, `/creators` and `/press` remain three `noindex` holding pages. Every page has one visible H1, landmarks (header/main/footer), a first-tab skip link to `#main-content`, visible focus, reduced-motion support and self-hosted fonts with no remote requests. Homepage trust modules and the Insights section stay hidden/omitted while approved data and articles do not exist; About trust modules stay hidden while empty; platform pages show a non-affiliation disclaimer; Work archive and case-study drafts show only labelled illustrative concepts with no clients, results or metrics; article cards/details state “Author and date unset until verified” with no `<time>`, bylines or dates; `/news` stays out of header/footer navigation and is linked contextually from `/insights`. Built pages render 52 original CSS/SVG “Media pending” placeholder frames (6 homepage, 13 Phase 4, 33 Phase 5), with no `<img>`, `<video>`, `<iframe>` or play controls. **Not built yet:** canonical URLs, `robots.ts`, `sitemap.ts`, Open Graph/Twitter images, structured data (including BreadcrumbList JSON-LD), real origin/domain, analytics/consent, `/privacy`, `/terms` and any production deployment. No indexing should be enabled until the owner approves the origin, copy, legal pages and launch. The items below are the target requirements for later phases.

## On-page SEO
- Each released page: unique title, useful meta description, canonical URL built from actual approved site origin, one meaningful H1, logical headings, descriptive links and image alt.
- Original service descriptions targeting natural user intent: influencer marketing, creator partnerships, campaign strategy, creator content and relevant platforms. No keyword stuffing or copied articles.
- Use Next Metadata API, open graph, social preview images from approved assets. No fake business location keywords or false claims.
- Link internal relevant services/work/insights; BreadcrumbList JSON-LD on meaningful detail pages if actual breadcrumbs shown.
- Organization schema: name and known URL/logo only, approved contacts/sameAs once available. No LocalBusiness/PostalAddress until verified. No fabricated reviews, ratings, awards, locations or team members. Validate structured data with appropriate tools.
- sitemap.ts includes only canonical, published, indexable routes with known site URL. robots.ts permits real production pages and references the sitemap; exclude API and preview routes. Protect draft/preview content: noindex is not access control.
- Unknown content slugs should return genuine 404. Use redirects only if mapping existing 101 Social URLs, never competitor routes. Avoid redirects to reference domain.

## Accessibility
- Target WCAG 2.2 AA: headings/landmarks, skip link, contrast, keyboard access, visible focus, labels, meaningful control semantics, dialog focus management, reduced motion, captions/alt and error announcements.
- Use native buttons for actions and anchors for navigation. Form fields get explicitly associated labels; don't rely on placeholders as labels.
- No autoplay audio, keyboard traps, flashing, fixed overlays obscuring content or interactions requiring hover.
- Test axe and manual keyboard/zoom/screen-reader smoke; automated checks alone are not enough.

## Performance budgets (targets, not measured)
- Representative mobile Lighthouse: performance >= 90 where practical, accessibility >= 95; field CWV targets LCP <= 2.5s, INP <= 200ms, CLS <= .1 (75th percentile; field data only after real traffic).
- Initial content payload avoid large unnecessary JS or media; prioritize actual LCP, split client code by route; defer below-fold and optional videos.
- Keep first screen static-first; avoid loading full showreel in initial route. Reserve dimensions for every media block. Use next/font/local and optimized next/image.
- Measure with Lighthouse/profiling on production build, throttled mobile; record date/device/throttling and actual numbers. Do not fabricate scores.

## Deployment
- Build on clean checkout with npm ci, lint, typecheck and e2e tests, then npm run build. Verify production start.
- Vercel project/root and Node.js version aligned with selected supported Next release; preview URLs protected/noindexed. Set server-only env variables and verify form transport on staging.
- Connect actual domain only after owner provides it; set correct site canonical and DNS. Verify TLS, www preference, sitemap and redirects. Do not guess a domain or email.
- Review privacy/terms for actual jurisdiction and data processing with owner; do not import competitor terms. Enable analytics/consent only where required and configured based on owner/legal review.
- Smoke test deployment: home, services, published work, inquiry form, sitemap, robots, 404 and image optimizer. Confirm no placeholder business details indexed and no broken social links. Submit sitemap to Search Console only when domain ownership and production approval are in place.
