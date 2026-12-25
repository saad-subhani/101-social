# Route matrix — 101 Social

Last updated: 26 December 2026 (end of Phase 3). Source of intended public routes: `docs/PAGES.md`. Feature scope is proposed and requires owner confirmation. Delivery groups below are workstream labels, not a replacement for the owner's approved phase sequence.

## Current implementation (Phase 3)

Every response is `noindex, nofollow` through root metadata. `/` is the original **draft homepage** built from `docs/HOMEPAGE.md` with draft copy in `src/content/home.ts`, three labelled illustrative concepts, six CSS/SVG “Media pending” placeholders, hidden empty trust modules and an omitted Insights section. All 18 non-root page routes below are static `noindex` **holding pages** rendered through the shared `src/components/routes/RouteHoldingPage` component with typed copy from `src/config/route-previews.ts`; they contain no forms and collect no data.

| Route | File / source | Current response | Notes |
|---|---|---|---|
| `/` | `src/app/(site)/page.tsx` + CSS; `src/content/home.ts` | 200, static prerender | Phase 3 original draft homepage; 7 sections + preview strip, 3 labelled illustrative concepts, 6 “Media pending” placeholders, draft copy; **pending owner approval** |
| `/services` | `src/app/(site)/services/page.tsx` | 200, static prerender | Holding page · Phase 3; services hub status |
| `/services/influencer-campaigns` | `src/app/(site)/services/influencer-campaigns/page.tsx` | 200, static prerender | Holding page · Phase 3; service page status |
| `/services/creator-sourcing` | `src/app/(site)/services/creator-sourcing/page.tsx` | 200, static prerender | Holding page · Phase 3; service page status |
| `/services/content-production` | `src/app/(site)/services/content-production/page.tsx` | 200, static prerender | Holding page · Phase 3; service page status |
| `/services/paid-social` | `src/app/(site)/services/paid-social/page.tsx` | 200, static prerender | Holding page · Phase 3; service page status |
| `/services/ambassadors-affiliates` | `src/app/(site)/services/ambassadors-affiliates/page.tsx` | 200, static prerender | Holding page · Phase 3; service page status |
| `/services/events-activations` | `src/app/(site)/services/events-activations/page.tsx` | 200, static prerender | Holding page · Phase 3; service page status |
| `/services/process` | `src/app/(site)/services/process/page.tsx` | 200, static prerender | Holding page · Phase 3; service page status |
| `/services/measurement` | `src/app/(site)/services/measurement/page.tsx` | 200, static prerender | Holding page · Phase 3; service page status |
| `/platforms/instagram` | `src/app/(site)/platforms/instagram/page.tsx` | 200, static prerender | Holding page · Phase 3; platform page status; no partnership implied |
| `/platforms/tiktok` | `src/app/(site)/platforms/tiktok/page.tsx` | 200, static prerender | Holding page · Phase 3; platform page status; no partnership implied |
| `/platforms/youtube` | `src/app/(site)/platforms/youtube/page.tsx` | 200, static prerender | Holding page · Phase 3; platform page status; no partnership implied |
| `/work` | `src/app/(site)/work/page.tsx` | 200, static prerender | Holding page · Phase 3; work archive status; no invented work |
| `/about` | `src/app/(site)/about/page.tsx` | 200, static prerender | Holding page · Phase 3; about status; no team/location claims |
| `/insights` | `src/app/(site)/insights/page.tsx` | 200, static prerender | Holding page · Phase 3; insights index status |
| `/contact` | `src/app/(site)/contact/page.tsx` | 200, static prerender | Holding page · Phase 3; inquiry experience status; no form, collects nothing |
| `/creators` | `src/app/(site)/creators/page.tsx` | 200, static prerender | Holding page · Phase 3; inquiry experience status; no form, collects nothing |
| `/press` | `src/app/(site)/press/page.tsx` | 200, static prerender | Holding page · Phase 3; inquiry experience status; no form or press kit, collects nothing |
| `/_not-found` | `src/app/not-found.tsx` | 404 for unknown paths | One H1, `noindex`, original recovery link to `/` |
| `/icon.svg` | `src/app/icon.svg` | 200, static asset | Provisional original geometric 1-0-1 favicon; not owner-approved brand media |
| Unknown path (test example: `/phase-3-unknown-route`) | `src/app/not-found.tsx` | Real HTTP 404 | Verified by Playwright; not a project route |

The production build reports 22/22 static pages generated. Its route list contains `/`, `/_not-found`, `/icon.svg` and these 18 holding routes: `/services/{influencer-campaigns,creator-sourcing,content-production,paid-social,ambassadors-affiliates,events-activations,process,measurement}`, `/platforms/{instagram,tiktok,youtube}`, `/work`, `/about`, `/insights`, `/contact`, `/creators`, `/press`.

No API routes, forms, sitemap, robots file, Open Graph images, schema or dynamic detail routes exist yet. `/news`, `/privacy`, `/terms`, `/work/[slug]` and `/insights/[slug]` are not built.

## Planned public routes and remaining gates

| Route | Page | Planned modules | Planned data / template | Delivery group | Current status and gate |
|---|---|---|---|---|---|
| `/` | Home | See `HOMEPAGE.md` | Composed from approved services, platforms, work and trust content | Homepage | Phase 3 draft homepage exists; final launch needs owner copy/style sign-off, confirmed offerings and approved media |
| `/services` | Services hub | Lead, offering cards, engagement models, FAQ, CTA | `src/content/services.ts` (planned) | Offering pages | Phase 3 holding page; confirm which offerings exist before publishing |
| `/services/influencer-campaigns` | Influencer campaigns | Goals, creative plan, creator sourcing, deliverables, compliance, CTA | `Service` detail template | Offering pages | Phase 3 holding page; offering approval and real template required |
| `/services/creator-sourcing` | Creator & celebrity partnerships | Tier/fit criteria, selection process, outreach, CTA | `Service` detail template | Offering pages | Phase 3 holding page; offering approval and real template required |
| `/services/content-production` | Creative and creator content | Formats, production stages, usage rights, samples, CTA | `Service` detail template | Offering pages | Phase 3 holding page; offering approval and real template required |
| `/services/paid-social` | Paid amplification | Strategy, authorized access, testing, reporting, CTA | `Service` detail template | Offering pages | Phase 3 holding page; offering approval and real template required |
| `/services/ambassadors-affiliates` | Longer-term partnerships | Ambassador vs affiliate options, deliverables, CTA | `Service` detail template | Offering pages | Phase 3 holding page; offering approval and real template required |
| `/services/events-activations` | Experiential | Planning, on-site creator coverage, execution, CTA | `Service` detail template | Offering pages | Phase 3 holding page; offering approval and real template required |
| `/services/process` | Process | Phases, brand responsibilities, sample deliverable summaries, CTA | `Service` detail template | Offering pages | Phase 3 holding page; confirm this is a service page or shared section |
| `/services/measurement` | Reporting & measurement | Definitions, data sources, cadence, attribution caveats, CTA | `Service` detail template | Offering pages | Phase 3 holding page; offering approval and real template required |
| `/platforms/instagram` | Instagram | Reels/stories/feed capabilities, sample formats, FAQ | `src/content/platforms.ts` (planned), `Platform` model | Offering pages | Phase 3 holding page; do not imply platform partnership or certification |
| `/platforms/tiktok` | TikTok | Short-form native content, discovery/testing, FAQ | `Platform` detail template | Offering pages | Phase 3 holding page; no platform partnership implied |
| `/platforms/youtube` | YouTube | Shorts and longer integrations, FAQ | `Platform` detail template | Offering pages | Phase 3 holding page; no platform partnership implied |
| `/work` | Work | Filterable list/grid of published case studies or labelled illustrative concepts | `src/content/work.ts` (planned); validated `?category=` | Proof & editorial | Phase 3 holding page; show meaningful empty state until approved items exist |
| `/work/[slug]` | Case study | Approved client, objective, approach, execution, results, gallery, related work | `CaseStudy` union (`verified` / `illustrative`) | Proof & editorial | Not built; drafts and unknown slugs must return 404; requires approved evidence/media |
| `/about` | About | Purpose, approach, differentiators, approved team and details | `site.ts`, `trust.ts` (approved entries only), original copy | Offering pages | Phase 3 holding page; real page requires approved copy; team/awards/partners stay suppressed while arrays are empty |
| `/insights` | Insights | Articles, optional category filter, lead + index | `src/content/insights.ts` (planned) | Proof & editorial | Phase 3 holding page; original approved articles only, meaningful empty state |
| `/insights/[slug]` | Article | Title, summary, date, original content, verified author, related | `Article` model; `generateStaticParams` / `dynamicParams = false` | Proof & editorial | Not built; drafts and unknown slugs must return 404; requires approved articles |
| `/news` | News | Approved original announcements or meaningful empty state | `src/content/news.ts` (planned), `NewsUpdate` model | Proof & editorial | Not built and not in the current navigation; confirm launch need and owner-approved announcements |
| `/contact` | Brand inquiry | Campaign brief UI and preview, creator route link | Planned `BrandBrief` form, schema and Route Handler (`FORMS.md`) | Inquiry flows | Phase 3 holding page, no form, collects nothing; no form transport, recipient or provider approved |
| `/creators` | Creator application | Application form, submission state, FAQs | Planned `CreatorApplication` flow | Inquiry flows | Phase 3 holding page, no form, collects nothing; no uploads, provider or privacy terms approved |
| `/press` | Press | Press inquiries, approved downloadable brand assets if present | Planned `PressInquiry` flow; approved manifest assets only | Inquiry flows | Phase 3 holding page, no form/downloads, collects nothing; no press kit or downloadable logo approved |
| `/privacy` | Privacy | Owner-approved privacy notice | Owner/legal copy | Legal & launch | Not built and not in the current navigation; placeholder legal text must not be published; confirm launch need |
| `/terms` | Terms | Owner-approved terms | Owner/legal copy | Legal & launch | Not built and not in the current navigation; placeholder legal text must not be published; confirm launch need |
| `/not-found` | 404 UI | Accessible message and recovery links | `src/app/not-found.tsx` (implemented) | Foundation | Implemented as Next.js convention, not a public indexable route; links to `/` with `noindex` |

## Dynamic content and indexing rules
- **Draft protection:** Only `status: "published"` content may render publicly. Draft, unknown or unapproved slugs return a real 404. Use `generateStaticParams` plus `dynamicParams = false` where appropriate.
- **Evidence integrity:** `verified` case studies require client and metric evidence; `illustrative` concepts must omit client names and metrics. Validate required fields and local asset existence before rendering.
- **Trust data:** `testimonials`, `partners` and `awards` in `src/content/trust.ts` stay empty until approval references exist; matching modules are omitted while empty.
- **Service coverage:** Publish only service and platform routes the owner confirms are offered. Proposed slugs, Phase 3 holding pages and homepage draft cards are not confirmed public claims; every reserved route stays `noindex` until replaced with approved content.
- **Indexing:** All Phase 3 responses (including `/` and the 404/error UI) are `noindex, nofollow` via root metadata. Canonicals, `robots.ts`, `sitemap.ts`, Open Graph images and structured data wait for the real origin and approved launch content (`SEO.md`). Previews must stay noindex.
- **Internal linking:** The shared shell (`SiteHeader`, mobile drawer and `SiteFooter`) and homepage link only to built internal routes using `src/config/navigation.ts` (homepage copy in `src/content/home.ts`) and never emit placeholder contact, social or legal links. The skip link `#main-content` is the intentional same-page anchor. Future shells must keep this rule.
- **Launch gates:** Real contact/legal details, approved media rights, verified work/trust evidence where shown, owner-approved service coverage and a tested form transport are required before release.
