# Change log and open decisions — 101 Social

**Last updated:** 26 December 2026 (end of Phase 5)

**Status:** Phase 5 is implemented and awaiting owner review. Phase 6 has not started and must not start until the owner explicitly approves it.

This is the running record requested by the owner for issues, open decisions and working defaults. Detailed implementation and verification evidence is in [`docs/PHASE-LOG.md`](docs/PHASE-LOG.md), the backlog is in [`docs/REMAINING_ISSUES.md`](docs/REMAINING_ISSUES.md), and media provenance is in [`docs/MEDIA-AUDIT.md`](docs/MEDIA-AUDIT.md).

## Phase 5 changes

### Implemented

- **Work archive and case-study detail templates** — `/work` and `/work/[slug]` are now `noindex, nofollow` draft templates rendered by `WorkArchive`, `WorkCard` and `CaseStudyDetail`. The archive is a dynamic Server Component (`ƒ` in the build) that awaits `searchParams`, validates `?category=` against categories derived only from visible published concepts and falls back to all concepts for invalid values. `/work/[slug]` is statically generated from `generateStaticParams` for published concepts only with `dynamicParams = false` and calls `notFound()` for draft or unknown slugs.
- **Insights index and article detail templates** — `/insights` and `/insights/[slug]` are now `noindex, nofollow` draft templates rendered by `InsightsIndex`, `ArticleCard` and `ArticleDetail`. `/insights` is a dynamic Server Component (`ƒ`) with the same derived-category filter and fallback behaviour as Work. `/insights/[slug]` is statically generated for published articles only with `dynamicParams = false` and returns a real 404 for draft or unknown slugs. The index includes a contextual cross-link to `/news`; `/news` stays out of header/footer navigation.
- **News page with meaningful empty state** — `/news` is a static `noindex` draft template rendered by `NewsPage` from `src/content/news.ts`. `newsUpdates` is intentionally empty (`publishedNewsUpdates` filters for published, non-empty entries), so the page shows the “No news updates to share yet.” empty state with links to `/insights` and `/press` instead of invented announcements or imported coverage.
- **Typed Phase 5 content and proof gating** — `src/content/work.ts` (3 published illustrative concepts: `product-storytelling`, `launch-moments`, `always-on-series`; categories `Creator-led content`, `Multi-creator campaign`, `Ambassador program`) and `src/content/insights.ts` (3 published original articles: `briefs-that-leave-room`, `creator-fit-beyond-reach`, `measurement-after-the-scroll`; categories `Strategy & briefs`, `Creator partnerships`, `Measurement`) plus `src/content/news.ts`. Each content file contains one hidden `status: "draft"` gate fixture (`unpublished-preview-example` / `unpublished-article-example`, both in `Draft-only category`) to prove drafts never render in listings, filters or generated routes. `isPublishableCaseStudy` requires published verified cases to carry a client, at least one metric and non-empty label/value/scope/period/evidence fields, while illustrative concepts must omit both; `isPublishableArticle` requires published status, a summary and at least one section. `publishedCaseStudies`, `publishedArticles`, `publishedNewsUpdates`, `workCategories` and `insightCategories` are derived from those gates. `src/lib/category.ts` adds `resolveActiveCategory` and `countItemsByCategory`.
- **Shared filter and empty-state UI** — `CategoryFilter` renders link-based category filters (`/work?category=...`, `/insights?category=...`) with counts and `aria-current="true"` on the active option; `EmptyState` renders reusable empty-state blocks. Both are Server Components and work without JavaScript.
- **Illustrative concepts only, no invented proof** — the three published concepts are labelled “Illustrative concept” everywhere; no client name, result, metric, quote or case metric is rendered. `CaseStudyDetail` still supports the verified branch (client line, evidence-referenced metric list) only when an approved verified entry exists; currently none do. Article cards and detail state “Author and date unset until verified”; no `<time>` elements, bylines, dates, external links, borrowed coverage or third-party sources are rendered.
- **Honest media placeholders** — no new media was downloaded and `docs/asset-manifest.json` is unchanged. Phase 5 pages reuse existing `pending_approval` manifest slots (`work-feature-01/02/03`, `work-detail-gallery`, `work-detail-video`, `insight-cover`) through original CSS/SVG `MediaFrame` “Media pending” placeholders: 3 on the Work archive, 6 on each case-study detail (hero, two gallery frames, a 16:9 reel-art video slot and two related cards), 3 on the Insights index, 3 on each article detail (cover plus two related cards) and 0 on News. No `<img>`, `<video>`, `<iframe>`, canvas, play control, logo or fake work is rendered.
- **Remaining holding pages and shell wording** — `src/config/route-previews.ts` and `RouteHoldingPage` now cover only `/contact`, `/creators` and `/press`, labelled “Holding page · Phase 5”; inquiry pages still state that nothing is collected. Header mega-menu/drawer notes, footer preview note, navigation comments, 404 copy and the media-audit report wording refer to Phase 5 drafts.
- **Evidence and tooling** — added `tests/phase-5.spec.ts` (10 tests: content model/gating/category helpers, Work archive/filter/fallback, case-study detail, draft/unknown work 404s, Insights index/metadata/cross-link, article detail, draft/unknown article 404s, News empty state/navigation exclusion, no-JavaScript filters and empty states, responsive overflow from 320px to 1920px); updated `tests/holding-pages.spec.ts` for the 19-link navigation map and three holding routes and `tests/phase-4.spec.ts` built-route set. Deleted `scripts/capture-phase-4.mjs` and added `scripts/capture-phase-5.mjs` (`capture:phase-5`) capturing 30 PNGs to `docs/screenshots/phase-5/`. `homepage.spec.ts` (5), `shell.spec.ts` (6) and `site-config.spec.ts` (2) are unchanged and still pass.

### Files and routes (summary)

- `src/content/{work,insights,news}.ts`, `src/lib/category.ts`, `src/types/content.ts`
- `src/components/routes/{WorkArchive,WorkCard,CaseStudyDetail,InsightsIndex,ArticleCard,ArticleDetail,NewsPage}/` (templates + CSS Modules), `src/components/ui/{CategoryFilter,EmptyState}/`
- `src/app/(site)/work/page.tsx`, `src/app/(site)/work/[slug]/page.tsx`, `src/app/(site)/insights/page.tsx`, `src/app/(site)/insights/[slug]/page.tsx`, `src/app/(site)/news/page.tsx`
- `src/config/route-previews.ts`, `src/config/navigation.ts`, `src/components/routes/RouteHoldingPage/RouteHoldingPage.tsx`, `src/components/shell/{SiteHeader,SiteFooter}`, `src/app/not-found.tsx`
- `scripts/capture-phase-5.mjs`, `scripts/audit-media.mjs`, `package.json`
- `tests/{phase-5,phase-4,holding-pages}.spec.ts`; deleted `scripts/capture-phase-4.mjs`

### Actual checks run

| Command | Result |
|---|---|
| `npm run lint` | Exit 0, no findings |
| `npm run typecheck` | Exit 0, no findings |
| `npm run audit:media` | 37 slots: 2 downloaded (fonts), 35 `pending_approval`, 0 errors, 0 warnings; report written to `docs/MEDIA-AUDIT.md` |
| `npm run test:e2e` | Next.js 16.5.3 production build succeeded with 26 page routes (`/`, 13 Phase 4 routes, `/work` and `/insights` dynamic, 3 `/work/*` and 3 `/insights/*` SSG, `/news`, 3 holding routes); **35 Playwright Chromium tests passed (33.7s)** |
| `npm run capture:phase-5` | Run against `next start` on `127.0.0.1:3100`; draft work detail printed `Draft work detail status: 404`; 30 screenshots captured in `docs/screenshots/phase-5/` with no browser errors |

Not yet verified: Firefox, WebKit, automated axe scans, real 200% browser zoom, screen-reader smoke, real devices, Lighthouse/performance budgets, full-site or real-media QA, forms/API, deployment.

## Working defaults adopted in Phases 2–5 (pending owner sign-off)

| ID | Area | Working default | Owner confirmation needed |
|---|---|---|---|
| W-01 | Palette | `--ink: #17231F`, `--paper: #F7F6F0`, `--white: #FFFFFF`, `--accent: #DDFC67`, `--accent-strong: #E8FF8F` (hover), `--muted: #50605A`, `--line: #D9DED5`, `--dark-muted: #C3CCC3`, `--error: #A12626`. Key tested contrast pairs pass WCAG AA (lowest Phase 2 computed pair 6.13:1; Phase 3 homepage test checks additional hero, dark process, service, platform, pending-note and closing pairs at a ≥4.5:1 threshold). Phase 4 and Phase 5 templates reuse the same tokens. | Confirm the palette or supply brand colours/guidelines. |
| W-02 | Typography | Self-hosted **Manrope** headings (variable 200–800) and **Inter** body (variable 100–900), Latin normal subset only, Fontsource `5.3.2` files under SIL OFL 1.1. Loaded via `next/font/local` with local fallbacks. | Confirm typefaces or supply licensed brand fonts; italic/extended subsets are not included. |
| W-03 | Wordmark and favicon | Original text wordmark “101 Social” with a small citrus square signal; provisional geometric 1-0-1 `src/app/icon.svg`. | Approve as-is or supply an owner-approved logo/wordmark and favicon. Neither is presented as an approved final logo. |
| W-04 | Layout and shell | Max container `90rem`, fluid gutter `clamp(1rem, 4.3vw, 4.5rem)`, section spacing `clamp(3rem, 8vw, 7rem)`, breakpoints `480/768/1024/1280/1536px`, menu switches at `64rem`. Sticky header compacts from `4.75rem` to `3.75rem` after 24px scroll. Mobile drawer under `64rem`. Homepage, Phase 4 and Phase 5 grids collapse at `44rem`/`48rem`/`52rem`/`56rem`/`60rem`/`64rem`/`68rem` as noted in each CSS Module. | Confirm shell geometry, sticky header behaviour, CTA wording/placement and footer groups. |
| W-05 | Motion | No motion library. CSS tokens (`160ms`, `260ms`, `600ms`) and one-shot `Reveal` (`IntersectionObserver`, 16px rise, stagger cap `280ms`); no JS/reduced motion leaves content visible. Phase 4 and Phase 5 templates use `Reveal` on section headers, cards, steps and lists; FAQs are static (no accordion JS) and filters are server-rendered links. | Confirm motion intensity and whether any later video/reel motion is wanted. |
| W-06 | Media | 35 non-font slots remain `pending_approval`; the Phase 3 homepage (6 placeholders), the Phase 4 draft pages (13 placeholders, one per page) and the Phase 5 Work, Insights and News routes (33 placeholder frames across the current 11 Phase 5 routes) use original CSS/SVG `MediaFrame` placeholders marked “Media pending”; no stock, reference, client or creator media downloaded. Fonts are the only downloaded assets. | Choose owned/commissioned vs licensed stock model, approve exact slots/sources and supply releases/permissions. |
| W-07 | Consent and tracking | No analytics, cookies, third-party embeds, advertising pixels or consent banner in Phase 5. | Confirm whether analytics/marketing tools are wanted and approve the consent/privacy approach before adding them. |
| W-08 | Indexing and route status | Every route is `noindex, nofollow` (root metadata). 26 page routes exist: `/` draft homepage, 13 Phase 4 draft pages (`/services`, eight `/services/*`, three `/platforms/*`, `/about`), 11 Phase 5 draft pages (`/work`, 3 `/work/*` detail routes, `/insights`, 3 `/insights/*` detail routes, `/news`) and 3 inquiry holding pages (`/contact`, `/creators`, `/press`). Navigation/footer link only to built routes (`/news` is linked contextually from `/insights`, not from header/footer). No placeholder contact, social or legal links exist. | Confirm launch route set, real domain/origin, contact/legal details and indexing timing. |
| W-09 | Draft copy | Original draft copy now covers the Phase 3 homepage (`src/content/home.ts`), Phase 4 service, platform and About pages (`src/content/{services,platforms,about}.ts`), and Phase 5 work concepts, original articles and news copy (`src/content/{work,insights,news}.ts`) plus holding-page copy. | Approve, revise or replace all copy before public launch. It is not approved final homepage, offering, editorial or agency copy. |

## Open decisions for owner

Reply against the IDs below (in chat or by editing this file). Working defaults stay in place until an owner decision is recorded; nothing is promoted to a public claim automatically.

| ID | Question | Why it matters / what is blocked | Current default |
|---|---|---|---|
| D-01 | What is the exact role, relationship and approved placement of **“101digital”**? Confirm spelling and whether it may appear in public copy, metadata, legal name or not at all. | Currently unused in public copy, metadata, legal text and schema. | Not used anywhere public. |
| D-02 | Which service and platform offerings are actually offered? Confirm, rename or remove each reserved route: influencer campaigns, creator & celebrity partnerships, content production, paid amplification, ambassador & affiliate programs, events & activations, process, reporting & measurement, Instagram, TikTok, YouTube. Also confirm the three homepage pillars, six proposed service cards and proposed platform focus (Instagram, TikTok, YouTube). | Phase 4 draft templates make no confirmed offering claims, but publishing/marketing them requires approval; pages must not imply unoffered services, platform partnerships or certifications. | 13 Phase 4 routes render `noindex` draft templates that label offerings as proposed; 3 inquiry routes remain holding pages; homepage labels its services/platforms as proposed. |
| D-03 | Media source model: owned/commissioned vs approved licensed stock? Who supplies creator/model releases, client permissions, shoot coverage and budget? Are any reference assets explicitly licensed (only with recorded rightsholder permission)? | Blocks real photography, video, work evidence, press kit and OG artwork (35 pending slots). | 35 slots `pending_approval`; CSS placeholders only (6 homepage, 13 Phase 4, 33 placeholder frames across Phase 5 routes). |
| D-04 | Final brand identity: approve or replace working palette, Manrope/Inter typography, text wordmark + square signal, provisional favicon and any brand guidelines. | Blocks visual sign-off and public branding; downloaded fonts include license documentation. | Working defaults W-01 to W-03. |
| D-05 | Real business and contact details: legal company name, website domain/origin, email, phone, WhatsApp, address, service regions, office hours, founding year, founder/team, approved social profile URLs. | Drives metadata/canonical origin, contact links, footer, schema and launch eligibility. | Placeholders in `src/config/site.ts`; no contact/social links rendered. |
| D-06 | Legal, privacy and consent: privacy policy, terms, jurisdiction, data processing, analytics/marketing tools, cookie consent needs. Also confirm whether `/news`, `/privacy` and `/terms` are needed at launch (and whether `/work/[slug]` and `/insights/[slug]` detail routes are part of launch). | Blocks legal pages, analytics/consent implementation, launch indexing and certain routes; work/insight detail routes also need approved content. | `/work/[slug]` and `/insights/[slug]` exist as `noindex` draft templates; `/news` exists as an `noindex` draft empty state linked only from `/insights`; `/privacy` and `/terms` are not built; no legal pages, tracking, cookies or consent banner. |
| D-07 | Inquiry flows: approved provider/CRM and recipient destination for brand, creator and press inquiries, verified sender domain, spam/rate-limit store, privacy acknowledgement wording, allowed markets, budget ranges, creator eligibility, response-time wording and whether uploads are ever needed. | Blocks Phase 6 forms/Route Handlers; no form may report delivery before a real server accepts it. | `/contact`, `/creators`, `/press` are holding pages that collect nothing; no API routes. Homepage, Phase 4 and Phase 5 CTAs link to them without implying a live form. |
| D-08 | Verified proof and trust data: real clients, approved case studies and descriptions, evidence-backed metrics (scope/period/source), testimonials, partners, awards, team members and any named locations. Supply permission references for each. | Blocks real work, about, trust and insights content; unverified items must stay hidden. | Trust arrays empty and their modules hidden; no client names, metrics, awards, testimonials or team/location claims; homepage shows three illustrative capability concepts only; Phase 4 service pages show an empty related-work state linking `/work`; About shows “Pending verified details”; Phase 5 `/work` shows three labelled illustrative concepts only and details omit client/metrics; `/work/[slug]` verified fields render only from approved data; Insights and News hide unset metadata and contain no invented updates. |
| D-09 | Editorial copy sign-off: approve or revise the Phase 3 homepage copy, the Phase 4 service, platform and About copy, the Phase 5 work concepts, article drafts and news copy, and holding-page copy; supply or approve final legal, inquiry and verified proof/editorial content when ready. | Draft copy is original but provisional and may not match the owner's positioning, scope or voice. | W-09 draft copy in `src/content/{home,services,platforms,about,work,insights,news}.ts`, `route-previews.ts` and the page templates. |
| D-10 | Navigation and route set: approve the header/footer structure, labels (“Services”, “Work”, “About”, “Insights”, “Contact”), CTA labels, service grouping and whether any reserved routes should be renamed, merged or removed before launch. Confirm whether Insights stays omitted from the homepage until published articles exist and whether `/news` remains contextually linked only from `/insights` or is promoted/removed. | Prevents treating draft routes/page templates as the final public route map. | 26 built page routes as listed in `src/config/navigation.ts` (home + 13 Phase 4 drafts + 11 Phase 5 drafts + 3 holding); homepage Insights section omitted while articles are drafts; `/news` is linked only from `/insights`; no `/privacy` or `/terms`. |
| D-11 | QA scope and tooling: confirm supported browsers (Chromium only so far; Firefox/WebKit?), axe integration, real 200% zoom, screen-reader smoke, real-device testing, performance/Lighthouse budgets and any analytics/CSP implications. | Phases 3–5 are verified on Chromium only; full-site QA is later-phase work. | Chromium Playwright checks only; no claims for Firefox/WebKit, axe, real zoom, screen readers, devices or performance scores. |
| D-12 | ESLint dependency path: keep `eslint@9.39.5` with `eslint-config-next@16.5.3` (clean peer tree but ESLint 9 prints a deprecation notice), or approve a later upgrade once `eslint-config-next` supports ESLint 10 without invalid peer ranges. | Affects tooling maintenance only; no runtime dependency. | Keep current pinned versions. |
| D-13 | Production/deployment plan: Vercel or another host, Node/runtime configuration, environment variables, DNS/domain cutover, preview protection and when to enable indexing. | Required before public launch; no deployment was performed in Phase 5. | None; previews stay `noindex, nofollow`. |

## Known issues and limitations

- `/` remains the Phase 3 **draft homepage**, the 13 Phase 4 routes are **draft service/platform/About pages**, and the 11 Phase 5 routes are **draft work, insights and news templates** awaiting owner approval, with provisional copy and placeholders. The three inquiry holding pages (`/contact`, `/creators`, `/press`) reserve those URLs and explain status; they are not final content.
- Phase 5 `/work` and each `/insights` index are dynamic Server Components because they read `?category=`. Unknown, invalid or draft-only category values fall back to showing all published items; filters derive categories only from visible published entries and work without JavaScript. Detail routes are statically generated for published slugs only with `dynamicParams = false`; draft (`unpublished-preview-example`, `unpublished-article-example`) and unknown slugs return real HTTP 404 responses.
- Phase 5 lists only illustrative concepts. No verified client, metric, quote, result, byline, publication date or news announcement exists yet; article metadata stays visibly unset and `/news` renders its empty state. Verified case-study and article branches remain supported by the content model but are not populated.
- The Phase 4 templates use static FAQs (no accordion JS) and an honest empty related-work state; they do not yet link to real case studies or approved proof.
- `tests/holding-pages.spec.ts` expects the “Holding page · Phase 5” label only on the three remaining holding routes and 200/noindex/one H1/no forms/no media on all 19 navigation routes; `tests/phase-5.spec.ts` expects “Author and date unset until verified”, empty news, derived filters and real 404s for draft slugs. Update deliberately as later phases replace or populate these.
- 35 media/proof slots are blocked on owner approvals and releases. No photography, video, client logos, testimonials, awards, press kit or OG artwork is downloaded or displayed; built pages show original CSS/SVG “Media pending” placeholders (6 homepage, 13 Phase 4, 33 placeholder frames across Phase 5 routes) and the homepage and Work archive show labelled illustrative capability concepts.
- Trust modules (testimonials, awards, partners) stay hidden while their arrays are empty; the homepage Insights section is omitted while no published original articles exist; About shows only a pending team/credentials status.
- No forms, API routes, CMS, database or authentication exist. No personal data is collected.
- No consent banner or tracking exists because no analytics, cookies or third-party embeds are present. Adding any requires D-06 to be resolved first.
- No sitemap, robots file, canonical URLs, Open Graph images or structured data exist; all routes are `noindex, nofollow` until domain and launch content are approved.
- The wordmark, favicon and font choices are provisional working decisions, not approved brand assets. Platform names are plain text and no platform affiliation is claimed.
- Next 16 names local font CSS families after the JavaScript constant, so the constants in `src/app/layout.tsx` are deliberately named `manrope` and `inter`; renaming them changes generated font-family names and should be paired with test updates.
- Automated browser checks are Chromium-only. Firefox/WebKit, axe, real 200% browser zoom, reduced-motion OS settings beyond Playwright emulation, screen readers, real devices and Lighthouse/performance budgets have not been run.
- ESLint 9.39.5 is clean for the current peer tree but prints a deprecation notice; tracked as D-12.
- `npm run audit:media` verifies manifest/disk consistency, hashes and basic provenance fields; it does not replace human legal review of licenses and releases.

## Screenshot evidence

### Phase 5 (current)

Stored under `docs/screenshots/phase-5/` (captured 26 December 2026 from the Phase 5 production build on `http://127.0.0.1:3100`):

| File | Viewport | Dimensions |
|---|---|---|
| `work-archive-desktop-top.png` | 1440×900 | 1440×900 |
| `work-archive-desktop-full.png` | 1440×900 | 1440×3629 |
| `work-archive-filtered-desktop-full.png` | 1440×900 | 1440×3251 |
| `work-archive-tablet-top.png` | 768×1024 | 768×1024 |
| `work-archive-tablet-full.png` | 768×1024 | 768×4113 |
| `work-archive-mobile-top.png` | 390×844 | 390×844 |
| `work-archive-mobile-full.png` | 390×844 | 390×5464 |
| `case-study-desktop-top.png` | 1440×900 | 1440×900 |
| `case-study-desktop-full.png` | 1440×900 | 1440×7457 |
| `case-study-alt-desktop-full.png` | 1440×900 | 1440×7215 |
| `case-study-tablet-full.png` | 768×1024 | 768×8896 |
| `case-study-mobile-full.png` | 390×844 | 390×8249 |
| `insights-index-desktop-top.png` | 1440×900 | 1440×900 |
| `insights-index-desktop-full.png` | 1440×900 | 1440×3559 |
| `insights-index-filtered-desktop-full.png` | 1440×900 | 1440×3536 |
| `insights-index-tablet-top.png` | 768×1024 | 768×1024 |
| `insights-index-tablet-full.png` | 768×1024 | 768×4101 |
| `insights-index-mobile-top.png` | 390×844 | 390×844 |
| `insights-index-mobile-full.png` | 390×844 | 390×5444 |
| `article-desktop-top.png` | 1440×900 | 1440×900 |
| `article-desktop-full.png` | 1440×900 | 1440×5151 |
| `article-alt-desktop-full.png` | 1440×900 | 1440×5191 |
| `article-tablet-full.png` | 768×1024 | 768×5679 |
| `article-mobile-full.png` | 390×844 | 390×6379 |
| `news-desktop-top.png` | 1440×900 | 1440×900 |
| `news-desktop-full.png` | 1440×900 | 1440×2561 |
| `news-tablet-full.png` | 768×1024 | 768×2566 |
| `news-mobile-full.png` | 390×844 | 390×3348 |
| `holding-press-desktop-full.png` | 1440×900 | 1440×1482 |
| `not-found-draft-work-desktop.png` | 1440×900 | 1440×900 |

Work archive, filtered archive, case-study top/full and mobile, Insights index top/full/filtered, article top/full/mobile, news top/full/mobile, mobile archive top/full, `/press` holding page and the draft-work 404 were visually reviewed after capture. The capture run confirmed the draft work detail returned HTTP 404 and reported no browser console or page errors.

### Phase 4 (historical)

Stored under `docs/screenshots/phase-4/` (captured 26 December 2026 from the Phase 4 production build on `http://127.0.0.1:3100`):

| File | Viewport | Dimensions |
|---|---|---|
| `services-hub-desktop-top.png` | 1440×900 | 1440×900 |
| `services-hub-desktop-full.png` | 1440×900 | 1440×6393 |
| `services-hub-tablet-top.png` | 768×1024 | 768×1024 |
| `services-hub-tablet-full.png` | 768×1024 | 768×7935 |
| `services-hub-mobile-top.png` | 390×844 | 390×844 |
| `services-hub-mobile-full.png` | 390×844 | 390×9451 |
| `service-detail-desktop-top.png` | 1440×900 | 1440×900 |
| `service-detail-desktop-full.png` | 1440×900 | 1440×5414 |
| `service-detail-mobile-full.png` | 390×844 | 390×7281 |
| `service-process-desktop-full.png` | 1440×900 | 1440×5255 |
| `platform-detail-desktop-top.png` | 1440×900 | 1440×900 |
| `platform-detail-desktop-full.png` | 1440×900 | 1440×5118 |
| `platform-detail-mobile-full.png` | 390×844 | 390×7427 |
| `about-desktop-top.png` | 1440×900 | 1440×900 |
| `about-desktop-full.png` | 1440×900 | 1440×5471 |
| `about-tablet-full.png` | 768×1024 | 768×6339 |
| `about-mobile-top.png` | 390×844 | 390×844 |
| `about-mobile-full.png` | 390×844 | 390×7051 |
| `services-menu-open.png` | 1440×900 | 1440×900 |
| `mobile-drawer-open.png` | 390×844 | 390×844 |
| `holding-work-desktop.png` | 1440×900 | 1440×900 |
| `holding-work-mobile.png` | 390×844 | 390×844 |
| `not-found-desktop.png` | 1440×900 | 1440×900 |

### Phase 3 (historical)

Stored under `docs/screenshots/phase-3/` (captured 26 December 2026 from the Phase 3 production build on `http://127.0.0.1:3100` after the tablet polish):

| File | Viewport | Dimensions |
|---|---|---|
| `home-desktop-top.png` | 1440×900 | 1440×900 |
| `home-desktop-full.png` | 1440×900 | 1440×8572 |
| `home-tablet-top.png` | 768×1024 | 768×1024 |
| `home-tablet-full.png` | 768×1024 | 768×8613 |
| `home-mobile-top.png` | 390×844 | 390×844 |
| `home-mobile-full.png` | 390×844 | 390×11447 |
| `services-menu-open.png` | 1440×900 | 1440×900 |
| `mobile-drawer-open.png` | 390×844 | 390×844 |
| `holding-page-desktop.png` | 1440×900 | 1440×900 |
| `not-found-desktop.png` | 1440×900 | 1440×900 |

### Phase 2 (historical)

Stored under `docs/screenshots/phase-2/` (captured 26 December 2026 from the Phase 2 production build; superseded by the Phase 3 homepage):

| File | Viewport | Dimensions |
|---|---|---|
| `style-frame-desktop-top.png` | 1440×900 | 1440×900 |
| `style-frame-desktop-full.png` | 1440×900 | 1440×6392 |
| `style-frame-mobile-top.png` | 390×844 | 390×844 |
| `style-frame-mobile-full.png` | 390×844 | 390×8705 |
| `services-menu-open.png` | 1440×900 | 1440×900 |
| `holding-page-desktop.png` | 1440×900 | 1440×900 |
| `not-found-desktop.png` | 1440×900 | 1440×900 |
| `mobile-drawer-open.png` | 390×844 | 390×844 |

## Next gate

Phase 5 is complete subject to owner review of the draft Work concepts, original Insights articles, News empty state and their copy (D-06, D-08, D-09, D-10). Phase 6 (per the owner's phase sequence) has not started. **Wait for explicit owner approval before starting Phase 6.** Decisions D-01 to D-13 can be answered incrementally, but D-04, D-05, D-06, D-07 and D-08 should be resolved before any public launch.
