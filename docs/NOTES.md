# Brand override and placeholders (historical, superseded)

> **Superseded 28 December 2026:** the owner replaced this original 101 Social plan with an authorized local visual mirror of `https://hireinfluence.com/` for a hiring demo, explicitly superseding the originality/no-reuse rules recorded below. The notes from 26 December 2026 and earlier are historical only. Current implementation: root [`README.md`](../README.md); decision log: [`change.md`](../change.md).

Last updated: 26 December 2026 (end of Phase 5).

## Owner-provided facts
- Brand display name: **101 Social**.
- Project: agency website connecting influencers/creators and brands.
- Reference: https://hireinfluence.com/ for scope and creative inspiration only; no reference source, class names, copy, clients or media may be reused.
- Required tech: Next.js.
- Content/identity details not supplied: use placeholders, never infer reference company's business information.
- **Originality instruction (25 December 2026):** all code, component names, CSS class names and styling must be authored originally for 101 Social and must not imitate reference source or class names.
- **Optional name “101digital” (25 December 2026):** owner stated “101digital” may be mentioned where needed. Its relationship or role is not specified, so it is not used in public copy, structured data, legal name or metadata yet. Clarify before use.
- **Delivery sequence:** the owner's 10-phase plan takes precedence over the 8-phase table in `SYSTEM-PROMPT.md`. Phase 1 (scaffold, foundation config/tokens, route matrix and evidence), Phase 2 (visual style frame, self-hosted fonts, responsive shell and media audit), Phase 3 (original homepage per `docs/HOMEPAGE.md`, draft copy, honest illustrations) and Phase 4 (reusable service, platform and About templates with original draft content) are complete. Phase 5 (Work archive/case-study detail, Insights index/article detail and News empty-state templates with original draft content) followed the owner's “keep going” after the Phase 4 report and is complete and awaiting owner review. Phase 6 has not started and requires explicit approval. See root `change.md` for all open decisions.

## Central config: src/config/site.ts
Use this concept (adapt typing), exact placeholders for development only:
```ts
export const site = {
  name: '101 Social',
  legalName: '[LEGAL COMPANY NAME]',
  tagline: '[APPROVED TAGLINE]',
  origin: '[WEBSITE DOMAIN]',
  email: '[CONTACT EMAIL]',
  phone: '[PHONE NUMBER]',
  whatsapp: '[WHATSAPP NUMBER]',
  location: '[CITY, COUNTRY]',
  address: '[BUSINESS ADDRESS]',
  officeHours: '[OFFICE HOURS]',
  serviceRegions: '[SERVICE REGIONS]',
  foundedYear: '[FOUNDING YEAR]',
  founder: '[FOUNDER NAME]',
  team: [],
  logo: null,
  social: {
    instagram: '[INSTAGRAM URL]',
    tiktok: '[TIKTOK URL]',
    youtube: '[YOUTUBE URL]',
    linkedin: '[LINKEDIN URL]',
    facebook: '[FACEBOOK URL]',
  },
}
```
Use a helper to detect unfilled values (e.g. starts "[" and ends "]"). In production, don't render placeholder phone/email anchors, map embeds, structured data or fake social links. Ask owner to supply valid values; do not guess. No absolute canonical until origin is valid. Do not expose private server recipient credentials.

### Phase 1–5 implementation of config and guards
- `src/config/site.ts` keeps the exact placeholder object above, typed with `as const`.
- `isPlaceholder(value)` matches fully bracketed strings such as `[CONTACT EMAIL]`.
- `isConfiguredValue(value)` returns true only for non-empty, non-placeholder strings.
- `getContactHref(channel)` supports `email`, `phone` and `whatsapp`; it returns `null` while the matching config value is pending. No contact, social or legal placeholder anchors are rendered in Phase 5.
- `src/content/trust.ts` exports empty `testimonials`, `partners` and `awards` arrays; homepage and About trust modules filter for `status === "published"` and stay hidden while the arrays are empty.
- `src/content/home.ts` (Phase 3; titles/lead harmonized in Phase 4) holds all draft homepage copy and capability examples; it adds no business facts, client claims or media.
- `src/content/{services,platforms,about}.ts` (Phase 4) hold all draft service, platform and About copy with typed entries, FAQs, process steps and media placeholder slots; no confirmed offering, proof or team claims are added.
- `src/content/{work,insights,news}.ts` (Phase 5) hold three labelled illustrative work concepts, three original draft articles with unset bylines/dates, and an intentionally empty news-updates collection with newsroom copy; publishability gates exclude draft fixtures and unverified proof, and `src/lib/category.ts` validates derived category filters.
- `src/config/navigation.ts` centralizes every header, mega-menu, contact-menu, mobile-drawer and footer link (19 destinations: `/`, 13 Phase 4 draft routes, `/work`, `/insights`, and 3 inquiry holding routes; `/news` is not included and is linked contextually from `/insights`); `src/config/route-previews.ts` holds typed holding-page copy for the three remaining holding routes (`/contact`, `/creators`, `/press`). Both contain internal routes only.

## Business/content questions for approval
- Confirm main services, markets, agency positioning and operating model; proposed offerings and color/font choices are not confirmed.
- Logo, colors and imagery/brand guidelines; creator photography and showreel permission. Current text wordmark and `src/app/icon.svg` are provisional and not owner-approved brand assets.
- Media approach for launch content (still open; Phases 2–5 downloaded only the two OFL fonts): owned/commissioned assets versus approved licensed stock; who supplies creator releases, client permissions and any music rights.
- What is “101digital”, and where (if anywhere) should the name appear? Confirm exact spelling, relationship and approval scope.
- Verified real clients, campaign descriptions, approved case-study media, metrics evidence, quotes and awards.
- Founder/team, company legal info, actual contact details, privacy jurisdiction, terms and form routing.
- Budget ranges, inquiry response times, creator eligibility, press/CRM integration.
- Actual domain and hosting environment.

Any data not supplied remains a placeholder/status, not a public claim. Replace draft content with owner-approved original copy. Update configuration and this file as decisions are received.

## Phase 1 decisions (25 December 2026)
- **Scaffold:** Next.js 16.5.3 App Router, React 19.3.1, strict TypeScript 6.0.3, npm and lockfile, CSS Modules + global variables, ESLint flat config, Playwright Chromium only for now.
- **ESLint version:** `eslint@9.39.5` with `eslint-config-next@16.5.3`. ESLint 10 produced invalid peer ranges from plugins bundled with `eslint-config-next`; ESLint 9.39.5 gives `npm ls --all` exit 0. It now prints a deprecation notice; revisit when `eslint-config-next` supports ESLint 10.
- **Temporary preview:** `/` is a `noindex, nofollow` foundation preview with an original preview layout, palette, type specimens, spacing/radius/motion tokens and config status. It is not the homepage and makes no client or performance claims.
- **Tokens:** `src/app/globals.css` adopts the proposed palette, type, spacing, layout, shape, motion and reduced-motion rules from `DESIGN-SYSTEM.md` as provisional values for Phase 2 approval.
- **Fonts:** Manrope (headings) and Inter (body) are only named as proposed first choices with system sans fallbacks. No font files or font packages were installed; self-hosting requires Phase 2 approval.
- **Motion:** no motion library was installed. Only CSS tokens and global reduced-motion rules exist. No scroll-linked hero, hover-only content or copied interaction geometry is permitted.
- **Favicon:** `src/app/icon.svg` is an original geometric 1-0-1 mark created for this project; it is a provisional favicon, not an approved logo or media asset.
- **Content model:** `src/types/content.ts` defines typed models for services, platforms, media, FAQs, metrics, verified/illustrative case studies, articles, news, testimonials, partners, awards and team. Verified case studies may carry client and metrics; illustrative concepts cannot.
- **Media:** all 37 manifest slots remain `pending_approval`; no production media was downloaded, no reference asset was imported, and `public/media/` contains only empty category folders plus README/`.gitkeep`.
- **Indexing:** root metadata remains `noindex, nofollow` through the build phases. Canonicals, sitemap, robots and schema wait for the approved origin and content.
- **Route status:** `/` returns 200; unknown routes return a real 404 through `not-found.tsx`; all other routes in `docs/ROUTE-MATRIX.md` are planned only.

## Phase 2 working decisions (26 December 2026; visual defaults carried into Phases 3–4)
Owner sign-off of the Phase 2 working defaults is still pending; these are working defaults, not final approvals. Full questions/IDs are in root `change.md`. The style frame at `/` was replaced by the Phase 3 draft homepage; palette, type, shell, motion and media/consent rules below remain in force.

- **Route/visual status (Phase 2, superseded):** `/` was the Phase 2 editorial visual style frame (`noindex, nofollow`), not the homepage; Phase 3 replaced it with the draft homepage. Phase 1's temporary foundation preview (`src/app/page.tsx`) was removed in Phase 2 and `/` lives in the `(site)` route group under the shared shell.
- **Shell + holding pages:** shared `SiteHeader`, `SiteFooter`, skip link and `main#main-content`. Phase 2 initially reserved 18 internal routes as honest `noindex` holding pages via `RouteHoldingPage` + `route-previews.ts`; Phase 4 replaced 13 of them with draft templates, leaving 5 holding pages (`/work`, `/insights`, `/contact`, `/creators`, `/press`). Holding pages include no forms and collect nothing; `/contact`, `/creators`, `/press` explicitly state this. Desktop Services mega-menu and Contact disclosure close with Escape (focus returns to trigger), outside click, focus leaving header, route change and selection. Mobile drawer is a modal dialog with focus trap, initial focus on Close, focus restoration, body scroll lock, Escape/backdrop/Close close and a native `<details>` Services disclosure. Menu switches at `64rem`.
- **Palette:** Phase 1 palette tokens adopted as working defaults in `globals.css`, with `--accent-strong: #E8FF8F` added for hover and focus tokens added. Tested key pairs meet WCAG AA (see `DESIGN-SYSTEM.md`). Final brand sign-off still required.
- **Fonts:** Manrope (headings, variable 200–800) and Inter (body, variable 100–900) self-hosted as Latin normal WOFF2 under `public/media/fonts/`, sourced from Fontsource 5.3.2 under SIL OFL 1.1 with license texts and SHA-256 records. Loaded with `next/font/local` in `src/app/layout.tsx`; JS consts are named `manrope` and `inter` because Next 16 derives CSS font families from those names. No remote font requests.
- **Wordmark/favicon:** original text wordmark “101 Social” with a small citrus square signal; `src/app/icon.svg` remains a provisional geometric 1-0-1 favicon. Neither is approved final brand media.
- **Motion:** no motion library. CSS tokens + one-shot `IntersectionObserver` `Reveal`; content visible without JS and under reduced motion; stagger cap 280ms. Header compacts after 24px scroll. No scroll hijacking, hover-only content or autoplay.
- **Media and consent:** 37 manifest slots = 2 downloaded fonts + 35 `pending_approval`. No photography, video, logos, proof or OG artwork downloaded. Style frame uses original CSS/SVG “Media pending” placeholders; `npm run audit:media` passes with 0 errors/0 warnings and writes `docs/MEDIA-AUDIT.md`. No analytics, cookies, third-party embeds or consent banner exist, so no consent UI was added.
- **Indexing/links:** every response stays `noindex, nofollow`. No sitemap, robots file, canonicals, OG images, schema, contact/social/legal placeholder links or external links exist. All nav/footer links are built internal routes.
- **“101digital”:** still not used in public copy, metadata, legal text or schema; relation/placement remains open (`change.md` D-01).
- **Evidence (Phase 2):** 19 Playwright tests in `tests/{style-frame,shell,holding-pages,site-config}.spec.ts`, media audit report, 8 screenshots in `docs/screenshots/phase-2/` and scripts `audit-media.mjs` / `capture-phase-2.mjs`. Phase 3 replaced the style-frame spec and Phase 2 capture script; see below and `PHASE-LOG.md`.

## Phase 3 working decisions (26 December 2026; homepage wording harmonized in Phase 4)
Owner review of Phase 3 is pending; these are working drafts, not final approvals.

- **Homepage at `/`:** original draft homepage per `docs/HOMEPAGE.md`, still `noindex, nofollow`, built as 7 `data-section` blocks (hero, what-we-do, selected-work, approach, services, about, closing-cta) plus a Phase 3 preview strip. All copy is draft in `src/content/home.ts`.
- **Pillars/platforms:** three connected pillars (Creator strategy, Content production, Performance) link to `/services/creator-sourcing`, `/services/content-production` and `/services/measurement`. Proposed platform focus is plain text chips for Instagram, TikTok and YouTube, labelled “pending confirmation” with a note that no logos, partnerships or certifications are implied; approved partner names would replace this strip only once published trust data exists.
- **Selected work:** three illustrative capability concepts only — Product storytelling, Coordinated launch moments, Always-on creator series. Each is labelled “Illustrative concept” and “Capability example only — not a client case.”, carries no client, metric, result or case link, and uses a `work-feature-*` placeholder.
- **Process:** ink band with four draft phases (Align on goals, Find the right voices, Build and activate, Learn and optimize) and one `capabilities-strategy` placeholder, linking to `/services/process`.
- **Service discovery:** six proposed service cards (Influencer campaigns, Creator & celebrity partnerships, Content production, Paid amplification, Ambassador & affiliate programs, Events & activations) linking to the Phase 4 draft service routes, plus a pending-confirmation note. Phase 4 harmonized the “Creator & celebrity partnerships” and “Paid amplification” titles/labels and the section lead/pending note; no service is presented as confirmed.
- **About/trust:** draft About story and three beliefs; testimonials, partners and awards modules render only from `published` trust entries and are hidden while empty; founder/team/location details appear only once confirmed. Insights section omitted while no original published articles exist.
- **Media:** `MediaFrame` gained a `wide` 3:2 ratio; the homepage uses six CSS/SVG “Media pending” placeholders tied to manifest ids `hero-portrait`, `hero-campaign`, `work-feature-01`, `work-feature-02`, `work-feature-03`, `capabilities-strategy`. No `<img>`, `<video>`, `<iframe>`, canvas or play control; 35 non-font slots still `pending_approval`.
- **Status wording and metadata:** Phase 3 holding pages read “Holding page · Phase 3” with “Back to the homepage” / “View the homepage” (Phase 4 changed the label to “Holding page · Phase 4” for the five remaining holding routes); 404/error copy and footer/drawer notes refer to the homepage. Root default title `101 Social — Creator-led influencer marketing`; homepage title `Creator-led influencer marketing`; description updated; robots `noindex, nofollow`.
- **Evidence (Phase 3):** 19 Playwright tests in `tests/{homepage,shell,holding-pages,site-config}.spec.ts`; 10 screenshots in `docs/screenshots/phase-3/`; `scripts/capture-phase-3.mjs`; media audit report regenerated. Full actual results are in `PHASE-LOG.md` and `change.md`.

## Phase 4 working decisions (26 December 2026)
Owner review of Phase 4 is pending; these are working drafts, not final approvals.

- **Templates and content:** 13 `noindex, nofollow` draft routes rendered by four reusable Server Components: `/services` (`ServiceHub`), eight `/services/*` pages (`ServiceDetail`), three `/platforms/{instagram,tiktok,youtube}` pages (`PlatformDetail`) and `/about` (`AboutPage`). Typed draft content lives in `src/content/{services,platforms,about}.ts`; each route file is a thin wrapper and there are no dynamic `[slug]` routes.
- **Section patterns:** the hub has grouped offerings (3 groups, 8 cards), 3 proposed engagement models, platform-focus cards, static FAQ cards and closing CTA; service pages have outcomes, inclusions, ink process band, related-work empty state linking `/work`, static FAQs and CTA; platform pages have a visible non-affiliation disclaimer, formats, selection considerations, related services, static FAQs and CTA; About has story, purpose/statement, beliefs, ink approach band, differentiators, “Pending verified details” team panel, hidden empty trust modules and CTA.
- **Honest states:** service related-work areas are empty states linking `/work`; platform names are plain text with no logos or partnership claims; About partner/testimonial/award modules stay hidden while trust arrays are empty; FAQs are static visible cards (no accordion JS).
- **Media:** each Phase 4 page renders exactly one 4:5 `MediaFrame` placeholder mapped to a `pending_approval` manifest slot: `capabilities-strategy` (hub), `service-*` per service/platform, and `about-editorial` (About). Built pages show 19 placeholders total (6 homepage + 13 Phase 4). Manifest and downloaded media unchanged.
- **Remaining holding pages:** `route-previews.ts` now covers only `/work`, `/insights`, `/contact`, `/creators`, `/press`; `RouteHoldingPage` shows “Holding page · Phase 4”; inquiry pages still collect nothing.
- **Navigation and homepage harmonization:** header/footer/hrefs unchanged, with Phase 4 wording in menus, footer, 404 and error copy; homepage service-card titles/labels, lead and pending note harmonized with Phase 4 draft services; the “Six ways we can help.” heading is unchanged.
- **Evidence (Phase 4):** 25 Playwright tests in `tests/{homepage,shell,site-config,phase-4,holding-pages}.spec.ts` passed in 23.1s; 23 screenshots in `docs/screenshots/phase-4/`; `scripts/capture-phase-4.mjs`; audit report regenerated (`37 slots / 2 downloaded / 35 pending / 0 errors / 0 warnings`). Full actual results are in `PHASE-LOG.md` and `change.md`.

## Phase 5 working decisions (26 December 2026)
Owner review of Phase 5 is pending; these are working drafts, not final approvals.

- **Templates and content:** 11 `noindex, nofollow` draft routes rendered by Server Component templates: `/work` (`WorkArchive`), `/work/[slug]` (`CaseStudyDetail`), `/insights` (`InsightsIndex`), `/insights/[slug]` (`ArticleDetail`) and `/news` (`NewsPage`), with `WorkCard`, `ArticleCard`, `CategoryFilter` and `EmptyState` shared UI. Typed draft content lives in `src/content/{work,insights,news}.ts`; category helpers live in `src/lib/category.ts`.
- **Indexes and filters:** `/work` and `/insights` are dynamic Server Components that await `searchParams`. Categories come only from visible published items (3 work categories, 3 insight categories); `?category=` values are validated with `resolveActiveCategory`, and invalid/unknown/differently-cased/draft-only values fall back to showing all items. Filters are server-rendered `?category=` links with counts and `aria-current="true"`, and pages stay meaningful with JavaScript disabled.
- **Detail routes and 404s:** `/work/[slug]` and `/insights/[slug]` use `generateStaticParams` over published, gate-passing entries only with `dynamicParams = false`; draft/unknown slugs return real HTTP 404s. Each file contains one hidden `status: "draft"` gate fixture (`unpublished-preview-example`, `unpublished-article-example`) in `Draft-only category` to prove drafts never render or expose filter categories.
- **Work content:** three published illustrative concepts (`product-storytelling`, `launch-moments`, `always-on-series`) labelled “Illustrative concept”, each with objective, approach, four execution steps, deliverables, 6 placeholders on detail (hero, two gallery frames, 16:9 reel-art video slot, two related cards) and no client, metrics, results or quotes. The verified branch (client line and evidence-referenced metrics) renders only for approved verified data, of which none exists.
- **Insights/news content:** three published original articles (`briefs-that-leave-room`, `creator-fit-beyond-reach`, `measurement-after-the-scroll`) with structured sections and key points; cards and details show “Author and date unset until verified” with no `<time>`, bylines, dates, external links or sources. `/news` renders its meaningful empty state (“No news updates to share yet.” linking `/insights` and `/press`) because `newsUpdates` is empty; `/news` stays out of header/footer navigation and is linked contextually from `/insights`.
- **Media:** Phase 5 renders 33 original CSS/SVG `MediaFrame` placeholders across built routes using existing `pending_approval` manifest slots: 3 Work archive cards, 6 per case-study detail, 3 Insights index covers, 3 per article detail, 0 News. Total built-route placeholders are 52 (6 homepage + 13 Phase 4 + 33 Phase 5). Manifest and downloaded media unchanged.
- **Shell and holding pages:** `route-previews.ts` now covers only `/contact`, `/creators`, `/press`; `RouteHoldingPage` shows “Holding page · Phase 5” and inquiry pages still collect nothing. Footer, drawer/mega-menu notes and 404 copy refer to Phase 5 drafts; header/footer hrefs unchanged (19 internal routes).
- **Evidence (Phase 5):** 35 Playwright tests in `tests/{homepage,shell,site-config,phase-4,phase-5,holding-pages}.spec.ts` passed in 33.7s; 30 screenshots in `docs/screenshots/phase-5/`; `scripts/capture-phase-5.mjs`; audit report regenerated (`37 slots / 2 downloaded / 35 pending / 0 errors / 0 warnings`). Full actual results are in `PHASE-LOG.md` and `change.md`.
