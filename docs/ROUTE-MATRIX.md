# Route matrix — 101 Social

Last updated: 25 December 2026. Source of intended public routes: `docs/PAGES.md`. Feature scope is proposed and requires owner confirmation. Delivery groups below are workstream labels, not a replacement for the owner's approved phase sequence.

## Current implementation (Phase 1)

| Route | File / source | Current response | Notes |
|---|---|---|---|
| `/` | `src/app/page.tsx` | 200, static prerender | Temporary `noindex, nofollow` foundation preview; **not** the final homepage or approved visual style frame |
| `/_not-found` | `src/app/not-found.tsx` | Internal Next.js route | Rendered with HTTP 404 for unknown paths; accessible H1 and link back to `/` |
| `/icon.svg` | `src/app/icon.svg` | 200, static asset | Provisional original 1-0-1 geometric favicon; not owner-approved brand media |
| Any unknown path (test example: `/phase-1-unknown-route`) | `src/app/not-found.tsx` | 404 | Verified by Playwright; not a project route |

No API routes, sitemap, robots file or planned inner pages exist yet. Every planned route below currently resolves to the 404 UI.

## Planned public routes

| Route | Page | Planned modules | Planned data / template | Delivery group | Phase 1 status and gate |
|---|---|---|---|---|---|
| `/` | Home | See `HOMEPAGE.md` | Composed from approved services, platforms, work and trust content | Homepage | Preview only; real homepage requires approved style frame and copy |
| `/services` | Services hub | Lead, offering cards, engagement models, FAQ, CTA | `src/content/services.ts` (planned) | Offering pages | Not built; confirm which offerings exist before publishing |
| `/services/influencer-campaigns` | Influencer campaigns | Goals, creative plan, creator sourcing, deliverables, compliance, CTA | `Service` detail template | Offering pages | Not built; offering approval required |
| `/services/creator-sourcing` | Creator & celebrity partnerships | Tier/fit criteria, selection process, outreach, CTA | `Service` detail template | Offering pages | Not built; offering approval required |
| `/services/content-production` | Creative and creator content | Formats, production stages, usage rights, samples, CTA | `Service` detail template | Offering pages | Not built; offering approval required |
| `/services/paid-social` | Paid amplification | Strategy, authorized access, testing, reporting, CTA | `Service` detail template | Offering pages | Not built; offering approval required |
| `/services/ambassadors-affiliates` | Longer-term partnerships | Ambassador vs affiliate options, deliverables, CTA | `Service` detail template | Offering pages | Not built; offering approval required |
| `/services/events-activations` | Experiential | Planning, on-site creator coverage, execution, CTA | `Service` detail template | Offering pages | Not built; offering approval required |
| `/services/process` | Process | Phases, brand responsibilities, sample deliverable summaries, CTA | `Service` detail template | Offering pages | Not built; confirm this is a service page or shared section |
| `/services/measurement` | Reporting & measurement | Definitions, data sources, cadence, attribution caveats, CTA | `Service` detail template | Offering pages | Not built; offering approval required |
| `/platforms/instagram` | Instagram | Reels/stories/feed capabilities, sample formats, FAQ | `src/content/platforms.ts` (planned), `Platform` model | Offering pages | Not built; do not imply platform partnership or certification |
| `/platforms/tiktok` | TikTok | Short-form native content, discovery/testing, FAQ | `Platform` detail template | Offering pages | Not built; no platform partnership implied |
| `/platforms/youtube` | YouTube | Shorts and longer integrations, FAQ | `Platform` detail template | Offering pages | Not built; no platform partnership implied |
| `/work` | Work | Filterable list/grid of published case studies or labelled illustrative concepts | `src/content/work.ts` (planned); validated `?category=` | Proof & editorial | Not built; show meaningful empty state until approved items exist |
| `/work/[slug]` | Case study | Approved client, objective, approach, execution, results, gallery, related work | `CaseStudy` union (`verified` / `illustrative`) | Proof & editorial | Not built; drafts and unknown slugs must return 404 |
| `/about` | About | Purpose, approach, differentiators, approved team and details | `site.ts`, `trust.ts` (approved entries only), original copy | Offering pages | Not built; team/awards/partners suppressed while arrays are empty |
| `/insights` | Insights | Articles, optional category filter, lead + index | `src/content/insights.ts` (planned) | Proof & editorial | Not built; original approved articles only, meaningful empty state |
| `/insights/[slug]` | Article | Title, summary, date, original content, verified author, related | `Article` model; `generateStaticParams` / `dynamicParams = false` | Proof & editorial | Not built; drafts and unknown slugs must return 404 |
| `/news` | News | Approved original announcements or meaningful empty state | `src/content/news.ts` (planned), `NewsUpdate` model | Proof & editorial | Not built; no imported third-party coverage |
| `/contact` | Brand inquiry | Campaign brief UI and preview, creator route link | Planned `BrandBrief` form, schema and Route Handler (`FORMS.md`) | Inquiry flows | Not built; no form transport, recipient or provider approved |
| `/creators` | Creator application | Application form, submission state, FAQs | Planned `CreatorApplication` flow | Inquiry flows | Not built; no uploads, provider or privacy terms approved |
| `/press` | Press | Press inquiries, approved downloadable brand assets if present | Planned `PressInquiry` flow; approved manifest assets only | Inquiry flows | Not built; no press kit or downloadable logo approved |
| `/privacy` | Privacy | Owner-approved privacy notice | Owner/legal copy | Legal & launch | Not built; placeholder legal text must not be published; launch gate |
| `/terms` | Terms | Owner-approved terms | Owner/legal copy | Legal & launch | Not built; placeholder legal text must not be published; launch gate |
| `/not-found` | 404 UI | Accessible message and recovery links | `src/app/not-found.tsx` (implemented) | Foundation | Implemented as Next.js convention, not a public indexable route; currently links to `/` |

## Dynamic content and indexing rules
- **Draft protection:** Only `status: "published"` content may render publicly. Draft, unknown or unapproved slugs return a real 404. Use `generateStaticParams` plus `dynamicParams = false` where appropriate.
- **Evidence integrity:** `verified` case studies require client and metric evidence; `illustrative` concepts must omit client names and metrics. Validate required fields and local asset existence before rendering.
- **Trust data:** `testimonials`, `partners` and `awards` in `src/content/trust.ts` stay empty until approval references exist; matching modules are omitted while empty.
- **Service coverage:** Publish only service and platform routes the owner confirms are offered. Proposed slugs are planning placeholders, not public claims.
- **Indexing:** Root metadata is currently `noindex, nofollow` for every response. Launch indexing, canonicals, `robots.ts`, `sitemap.ts`, Open Graph data and structured data wait for the real origin and approved content (`SEO.md`). Previews must stay noindex.
- **Internal linking:** No shared header, navigation or footer exists in Phase 1. Later shells must link only to built routes and approved contact/social channels; placeholder config never becomes a link.
- **Launch gates:** Real contact/legal details, approved media rights, verified work/trust evidence where shown, and a tested form transport are required before release.
