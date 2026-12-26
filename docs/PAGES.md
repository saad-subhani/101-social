# Route and page map

**Phase 4 status (26 December 2026):** `/` is the original `noindex` **draft homepage** built from `HOMEPAGE.md` and `src/content/home.ts`. The 13 services, platforms and About routes are now `noindex` **Phase 4 draft templates** (`ServiceHub`, `ServiceDetail`, `PlatformDetail`, `AboutPage`) built from `src/content/{services,platforms,about}.ts`. The remaining five non-root routes (`/work`, `/insights`, `/contact`, `/creators`, `/press`) remain reserved as `noindex` holding pages under the shared shell. Everything is pending owner approval; `/work/[slug]`, `/insights/[slug]`, `/news`, `/privacy` and `/terms` are not built. See `ROUTE-MATRIX.md` for exact current responses and gates; all proposed feature scopes remain subject to owner confirmation.

Use canonical clean slugs below; this original site does not need to mirror reference URL structure. Feature scopes are proposals pending service owner confirmation. Pages exposing unfinished content may be development-only or noindexed until approved.

| Route | Page | Modules |
|---|---|---|
| / | Home | See HOMEPAGE.md |
| /services | Services hub | Lead, offering cards, engagement models, FAQ, CTA |
| /services/influencer-campaigns | Influencer campaigns | Goals, creative plan, creator sourcing, deliverables, compliance, CTA |
| /services/creator-sourcing | Creator & celebrity partnerships | Tier/fit criteria, selection process, outreach, CTA |
| /services/content-production | Creative and creator content | Formats, production stages, usage rights, samples, CTA |
| /services/paid-social | Paid amplification | Strategy, authorized account access, testing, reporting, CTA |
| /services/ambassadors-affiliates | Longer-term partnerships | Ambassador vs affiliate options, deliverables, CTA |
| /services/events-activations | Experiential | Activation planning, on-site creator coverage, execution, CTA |
| /services/process | Process | Process phases, brand responsibilities, sample deliverable summaries, CTA |
| /services/measurement | Reporting & measurement | Definitions, data sources, reporting cadence, attribution caveats, CTA |
| /platforms/instagram | Instagram | Reels/stories/feed capabilities, sample formats, FAQ |
| /platforms/tiktok | TikTok | Short-form native content, discovery/testing, FAQ |
| /platforms/youtube | YouTube | Shorts and longer integration formats, FAQ |
| /work | Work | Filterable list/grid of published work or illustrative concepts |
| /work/[slug] | Case study | Approved client, objective, approach, execution, results, gallery, related case |
| /about | About | Agency purpose, approach, differentiators, approved team and details |
| /insights | Insights | Articles, optional category filter, lead + index |
| /insights/[slug] | Article | Title, summary, date, original content, author (verified), related |
| /news | News | Approved announcements, otherwise meaningful empty state |
| /contact | Brand inquiry | Campaign brief form and preview, creator route link |
| /creators | Creator application | Application form, submission state, FAQs |
| /press | Press | Press inquiries, approved downloadable brand assets (if present) |
| /privacy | Privacy | Owner-approved privacy notice |
| /terms | Terms | Owner-approved terms |
| /not-found | 404 UI | Accessible message, links home and services (Next not-found.tsx; not a public explicit route) |

## Shared template patterns
ServiceDetail (Phase 4 draft built): Preview strip -> Breadcrumbs -> Hero (CTA pair + note) -> Outcomes -> What's included -> ink Process band -> Related work empty state (links to `/work`) -> static FAQ cards -> Closing CTA. Content in a single typed data file (`src/content/services.ts`); static route wrappers for the eight service routes, no dynamic `[slug]` route yet.
PlatformDetail (Phase 4 draft built): Preview strip -> Breadcrumbs -> Hero with visible non-affiliation disclaimer -> Formats under consideration -> creator selection considerations -> Related services -> static FAQ cards -> Closing CTA. Do not imply partnerships/certifications with platforms.
About (Phase 4 draft built): Preview strip -> Breadcrumbs -> Hero -> Purpose + statement -> Beliefs -> ink Approach band -> Differentiators -> Team/credentials pending panel (trust modules render only from published data) -> Closing CTA.
ServiceHub (Phase 4 draft built): Preview strip -> Hero -> grouped offerings (Campaigns / Creative / Strategy) -> Engagement models + pending note -> Platform focus + no-logos note -> static FAQ cards -> Closing CTA.
CaseStudy: a wide campaign poster, main objective and narrative; only include verified data. Optional video with controls/captions. All media must match that project and have permission. Add related Work links.
InsightArticle: one H1, content headings, date only if real, linked source references and relevant author; use sanitized trusted content. Never scrape articles or duplicate competitor text.
News: publish original updates only; no imported press coverage that implies 101 Social was featured.

## Filter implementation
List work categories from published items, default “All”. Query string `?category=` optional; validate allowed values, fallback to all. Filter by category on client or server, show explicit empty state, preserve keyboard focus. No invented categories for hidden items. Filter labels convey selected state; page still meaningful without JS.

## Navigation
Current desktop services grouping in `src/config/navigation.ts`: Campaigns (influencer campaigns, creator & celebrity partnerships, ambassador & affiliate programs), Creative (content production, events & activations, paid amplification), Strategy (our process, reporting & measurement) and Platforms (Instagram, TikTok, YouTube). Compact mobile disclosure groups the same links. Header CTA /contact. Footer links to core routes and creator/press; omit nonexistent legal/social links until approved in production, with legal approval a launch gate.

## Missing-content handling
Data status: draft | published. Draft cases/articles inaccessible in production (404). No placeholder page titles indexed. Use generateStaticParams, dynamicParams=false where supported and appropriate, or explicitly call notFound for unknown/unpublished slugs. Publish service/platform pages only after offering validation. Use original article/case content.
