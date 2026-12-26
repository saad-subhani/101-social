# Route and page map

**Phase 5 status (26 December 2026):** `/` is the original `noindex` **draft homepage** built from `HOMEPAGE.md` and `src/content/home.ts`. The 13 services, platforms and About routes are `noindex` **Phase 4 draft templates** (`ServiceHub`, `ServiceDetail`, `PlatformDetail`, `AboutPage`) built from `src/content/{services,platforms,about}.ts`. The 11 Work, Insights and News routes are `noindex` **Phase 5 draft templates** (`WorkArchive`, `WorkCard`, `CaseStudyDetail`, `InsightsIndex`, `ArticleCard`, `ArticleDetail`, `NewsPage`) built from `src/content/{work,insights,news}.ts`: `/work` and `/insights` are filterable dynamic indexes, `/work/[slug]` and `/insights/[slug]` are statically generated for published entries only (draft/unknown slugs return real 404s), and `/news` renders a meaningful empty state. The remaining three inquiry routes (`/contact`, `/creators`, `/press`) remain reserved as `noindex` holding pages under the shared shell. Everything is pending owner approval; `/privacy` and `/terms` are not built. See `ROUTE-MATRIX.md` for exact current responses and gates; all proposed feature scopes remain subject to owner confirmation.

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
| /work | Work | Filterable list/grid of published work or illustrative concepts (Phase 5 draft built) |
| /work/[slug] | Case study | Illustrative/verified objective, approach, execution, deliverables, results, gallery, video slot, related case (Phase 5 draft built for published entries; 404 otherwise) |
| /about | About | Agency purpose, approach, differentiators, approved team and details (Phase 4 draft built) |
| /insights | Insights | Articles, optional category filter, lead + index, contextual news cross-link (Phase 5 draft built) |
| /insights/[slug] | Article | Title, summary, unset/verified metadata, key points, original sections, related (Phase 5 draft built for published entries; 404 otherwise) |
| /news | News | Approved announcements, otherwise meaningful empty state (Phase 5 draft built; not in navigation) |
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
WorkArchive (Phase 5 draft built): Preview strip -> Breadcrumbs -> Hero (CTAs + archive status panel) -> filter bar (server-rendered `?category=` links + results count) -> 3-column WorkCard grid (illustrative badge, no client/results) -> honesty note -> Closing CTA. Filtered and all-empty `EmptyState` variants; categories derive only from visible published entries; invalid/draft-only categories fall back to all. Content in `src/content/work.ts`; route `/work` awaits `searchParams`.
CaseStudyDetail (Phase 5 draft built): Preview strip -> Breadcrumbs -> Hero (illustrative disclaimer or verified client line; hero placeholder) -> Objective -> Approach -> ink Execution band (numbered steps) -> Deliverables (check list) -> Gallery placeholders -> 16:9 reel-art video placeholder -> conditional verified-results metrics list -> Related concept WorkCards -> Closing CTA. `/work/[slug]` is statically generated for published concepts with `dynamicParams = false`; drafts/unknown slugs return 404.
InsightsIndex (Phase 5 draft built): Preview strip -> Breadcrumbs -> Hero (CTAs + reading-list panel) -> filter bar (server-rendered `?category=` links + results count) -> 3-column ArticleCard grid (category, “Original article” badge, “Author and date unset until verified”) -> filtered/all-empty `EmptyState` -> contextual `/news` cross-link section -> Closing CTA. Content in `src/content/insights.ts`; route `/insights` awaits `searchParams`.
ArticleDetail (Phase 5 draft built): Preview strip -> Breadcrumbs -> Hero (unset-metadata note; 16:9 cover placeholder) -> “In short” key-points list -> structured article sections (optional bullet lists) -> draft note -> Related ArticleCards -> Closing CTA. `/insights/[slug]` is statically generated for published articles with `dynamicParams = false`; drafts/unknown slugs return 404. No bylines, dates, `<time>`, external links or sources are rendered while unset.
NewsPage (Phase 5 draft built): Preview strip -> Breadcrumbs -> Hero (CTAs + newsroom status panel) -> meaningful `EmptyState` (“No news updates to share yet.” with `/insights` and `/press` links) while `newsUpdates` is empty; a published non-empty list would render as update cards -> Closing CTA. `/news` is not in header/footer navigation; it is linked contextually from `/insights`.
CaseStudy (general): a wide campaign poster/concept visual, main objective and narrative; include verified client and evidence-backed metrics only from approved data. Optional video slot shows placeholder art with no player until approved footage exists. All media must match that project and have permission. Add related Work links.
InsightArticle (general): one H1, content headings, date/author only if verified, linked source references only when approved; use original trusted content. Never scrape articles or duplicate competitor text.
News (general): publish original announcements only; no imported press coverage that implies 101 Social was featured.

## Filter implementation
List work/insights categories from visible published items only, default “All”. Query string `?category=` optional; validate allowed values against those derived categories (`resolveActiveCategory`), fall back to all on invalid/unknown/differently-cased/draft-only values, show explicit empty state, preserve keyboard focus. No invented categories for hidden items. Filter labels convey selected state with `aria-current="true"`; counts come from `countItemsByCategory`. Filters are server-rendered links; the page and results remain meaningful without JS.

## Navigation
Current desktop services grouping in `src/config/navigation.ts`: Campaigns (influencer campaigns, creator & celebrity partnerships, ambassador & affiliate programs), Creative (content production, events & activations, paid amplification), Strategy (our process, reporting & measurement) and Platforms (Instagram, TikTok, YouTube). Compact mobile disclosure groups the same links. Header CTA /contact. Footer links to core routes and creator/press; omit nonexistent legal/social links until approved in production, with legal approval a launch gate.

## Missing-content handling
Data status: draft | published. Draft cases/articles inaccessible in production (404). No placeholder page titles indexed. Use generateStaticParams, dynamicParams=false where supported and appropriate, or explicitly call notFound for unknown/unpublished slugs. Publish service/platform pages only after offering validation. Use original article/case content.
