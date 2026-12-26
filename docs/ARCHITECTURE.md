# Next.js architecture

## Stack
Next.js App Router + TypeScript + React, CSS Modules + `globals.css`, npm, ESLint, Playwright. Use Vercel for deployment if approved. Prefer plain CSS and minimal dependencies.
Server Components by default. Client components for menus, dialogs, previews, filters/forms and motion. Use next/image and next/link. Do not include reference site JS/CSS or backend.
No CMS, database or auth requested. Keep local typed content files for initial release, add CMS only if owner requests it.

### Pinned versions (set in Phase 1, unchanged in Phases 2–4)
- Runtime: `next@16.5.3`, `react@19.3.1`, `react-dom@19.3.1`, Node.js `>=20.9.0` (built on 26.1.0).
- Types/tooling: `typescript@6.0.3`, `eslint@9.39.5`, `eslint-config-next@16.5.3`, `@playwright/test@1.66.1`, `@types/node@26.6.12`, `@types/react@19.3.4`, `@types/react-dom@19.3.0`.
- TypeScript stays below 6.1 because `eslint-config-next@16.5.3` declares `<6.1.0` (TypeScript 7 is not used).
- ESLint 9.39.5 is used because ESLint 10 conflicts with peer ranges of plugins bundled inside `eslint-config-next@16.5.3`. `npm ls --all` is clean; ESLint 9 now prints a deprecation notice, tracked in `REMAINING_ISSUES.md`.
- Lockfile committed. No CSS framework, component library, motion library or state library installed. Phases 2–4 added no npm dependencies; the two fonts are static files in `public/media/fonts/` loaded through `next/font/local`.

## Phase 1 implementation (actual)
```text
src/app/
  layout.tsx            root metadata (noindex, nofollow), lang="en"
  page.tsx              temporary foundation preview (Phase 1 only)
  page.module.css       locally scoped original class names
  globals.css           reset, proposed CSS variables, focus/reduced-motion rules
  not-found.tsx         404 UI with recovery link
  error.tsx             client error boundary with reset action
  status.module.css     shared 404/error styles
  icon.svg              provisional original geometric favicon
src/config/site.ts      placeholders + isPlaceholder/isConfiguredValue/getContactHref
src/content/trust.ts    testimonials/partners/awards = [] (approved data only)
src/types/content.ts    typed content model (service, platform, media, FAQ, metric, case study, article, news, trust, team)
public/media/           README + empty directories: brand, home, work, services, about, insights, videos, fonts, placeholders
tests/
  foundation.spec.ts    preview, tokens, placeholders, overflow, 404
  site-config.spec.ts   placeholder/config guard unit tests
```
Built routes in Phase 1: `/` (static preview), `/_not-found` (404 UI) and `/icon.svg`. The models add `navigationLabel`, `group`, `summary`, `outcomes`, `inclusions`, `process`, `Platform` and trust approval fields beyond the illustrative snippets below. `CaseStudy` is a union: verified case studies may include `client` and `metrics`; illustrative concepts cannot. Phase 1 had no component, form, API, CMS or database; Phase 2 adds the components/routes below and still has no forms, API, CMS or database.

## Phase 2 implementation (historical record, 26 December 2026 — style frame superseded by the Phase 3 homepage)
```text
src/app/
  layout.tsx                 root noindex metadata; self-hosted Manrope + Inter via next/font/local
  globals.css                Phase 2 tokens, font stacks, focus/selection, reduced-motion rules
  not-found.tsx              404 UI with style-frame recovery link
  error.tsx                  client error boundary with reset action
  status.module.css          shared 404/error styles
  icon.svg                   provisional original geometric favicon
  (site)/
    layout.tsx               skip link, SiteHeader, main#main-content, SiteFooter
    layout.module.css
    page.tsx                 Phase 2 editorial visual style frame (noindex; not final homepage)
    page.module.css
    services/page.tsx        holding page
    services/{influencer-campaigns,creator-sourcing,content-production,paid-social,ambassadors-affiliates,events-activations,process,measurement}/page.tsx
    platforms/{instagram,tiktok,youtube}/page.tsx
    work/page.tsx            holding page
    about/page.tsx           holding page
    insights/page.tsx        holding page
    contact/page.tsx         holding page (no form; collects nothing)
    creators/page.tsx        holding page (no form; collects nothing)
    press/page.tsx           holding page (no form; collects nothing)
src/components/
  brand/Wordmark/            text wordmark + citrus square signal (provisional)
  media/MediaFrame/          original CSS/SVG "Media pending" placeholders
  motion/Reveal/             one-shot IntersectionObserver reveal, visible without JS/reduced motion
  routes/RouteHoldingPage/   shared honest holding-page UI
  shell/SiteHeader/          client island: desktop mega/contact menus, mobile drawer, sticky state
  shell/SiteFooter/          config-driven footer
  ui/{ButtonLink,Icons}      shared button link and original inline icons
src/config/
  navigation.ts              single source for header, menu, footer and mobile links
  route-previews.ts          typed holding-page content for the 18 reserved routes
src/lib/cx.ts                small class-name join helper
public/media/fonts/          manrope.woff2 + inter.woff2, OFL 1.1 texts, provenance README
scripts/
  audit-media.mjs            manifest/disk/license-field audit -> docs/MEDIA-AUDIT.md
  capture-phase-2.mjs        production-server screenshot capture -> docs/screenshots/phase-2/
tests/
  style-frame.spec.ts        5 tests: tokens/noindex/placeholders, fonts, contrast, reveal, overflow
  shell.spec.ts              6 tests: desktop menus, sticky/active, mobile drawer, tablet, footer, skip link
  holding-pages.spec.ts      6 tests: nav coverage, 19 hrefs, holding copy, inquiry pages, overflow, 404
  site-config.spec.ts        2 tests: placeholder guards and configured values
```
Built routes in Phase 2: `/` (static style frame), 18 static holding pages (`/services`, eight `/services/*` pages, `/platforms/{instagram,tiktok,youtube}`, `/work`, `/about`, `/insights`, `/contact`, `/creators`, `/press`), `/_not-found` (404 UI) and `/icon.svg`. The production build reports 22/22 static pages generated. `src/app/page.tsx` and `src/app/page.module.css` from Phase 1 were removed when `/` moved into the `(site)` route group.

Key architectural decisions:
- **Route group:** `(site)` owns the shared shell; global `not-found.tsx`/`error.tsx` stay outside it. All 18 holding pages render the shared `RouteHoldingPage` with typed copy from `route-previews.ts`.
- **Fonts:** `next/font/local` loads `public/media/fonts/manrope.woff2` and `inter.woff2`. Next 16 derives generated CSS families from the JavaScript const names, so the consts are `manrope` and `inter` (not generic names); this is verified by the Playwright font test. No remote font requests.
- **Client boundaries:** `SiteHeader`, `Reveal`, and `error.tsx` are client components. Pages, footer, holding pages, Wordmark, ButtonLink and MediaFrame render on the server. No form, API route, CMS, database, auth or third-party script exists.
- **Menu state:** desktop Services/Contact disclosures close on Escape (focus returns to trigger), outside pointer-down, focus leaving the header, route change and explicit selection. The mobile drawer renders as `role="dialog"` with `aria-modal`, focus trap, initial focus on Close, body scroll lock, Escape/backdrop/Close-button close and focus restoration.
- **Media honesty:** `MediaFrame` renders abstract CSS/SVG art variants labelled “Media pending” with captions; it never renders `<img>`, `<video>`, play buttons or borrowed content. 35 manifest media slots remain `pending_approval`.
- **No consent surface yet:** no analytics, cookies or third-party embeds exist, so no cookie banner or preference store was added; see `change.md`.

All Phase 2 routes are `noindex, nofollow`; there are no detail routes (`/work/[slug]`, `/insights/[slug]`), `/news`, `/privacy` or `/terms`.

## Phase 3 implementation (actual, 26 December 2026)

`/` is now the original draft homepage pending owner review; the shared shell, fonts, media placeholders, client boundaries and 18 holding pages continue unchanged.

```text
src/app/
  layout.tsx                 root noindex metadata; default title "101 Social — Creator-led influencer marketing"; local Manrope + Inter
  globals.css                token comment updated; palette/type/spacing/focus/reduced-motion tokens unchanged
  not-found.tsx              404 UI with "Back to the homepage" recovery link
  error.tsx                  client error boundary with reset + "Back to the homepage"
  status.module.css          shared 404/error styles
  icon.svg                   provisional original geometric favicon
  (site)/
    layout.tsx               skip link, SiteHeader, main#main-content, SiteFooter
    page.tsx                 Phase 3 original draft homepage (server component; Reveal islands only)
    page.module.css          homepage sections, grids, tablet process-media cap (28rem from 48rem, none at 64rem)
    services/..., platforms/..., work/about/insights/contact/creators/press  same 18 holding page files
src/components/
  brand/Wordmark/            text wordmark + citrus square signal (provisional)
  media/MediaFrame/          added `wide` (3:2) ratio; CSS/SVG "Media pending" placeholders
  motion/Reveal/             one-shot IntersectionObserver reveal (unchanged)
  routes/RouteHoldingPage/   "Holding page · Phase 3", "Back to the homepage", "View the homepage"
  shell/SiteHeader/          client island: desktop menus, mobile drawer, sticky state; Phase 3 drawer note
  shell/SiteFooter/          config-driven footer; Phase 3 preview note
  ui/{ButtonLink,Icons}      shared button link and original inline icons
src/content/
  home.ts                    typed draft homepage copy: pillars, proposed platforms, 3 illustrative concepts, 4 steps, 6 services, about story, beliefs
  trust.ts                   testimonials/partners/awards = [] (published-only trust data)
src/config/
  navigation.ts              single source for header, menu, footer and mobile links
  route-previews.ts          typed holding-page copy for the 18 reserved routes (process preview references homepage)
src/lib/cx.ts                small class-name join helper
public/media/fonts/          manrope.woff2 + inter.woff2, OFL 1.1 texts, provenance README
scripts/
  audit-media.mjs            manifest/disk/license-field audit -> docs/MEDIA-AUDIT.md
  capture-phase-3.mjs        production-server capture -> docs/screenshots/phase-3/ (10 PNGs)
tests/
  homepage.spec.ts           5 tests: honesty/structure/tokens/CTAs/placeholders/no external links, fonts, contrast, reveal, overflow
  shell.spec.ts              6 tests: desktop menus, sticky/active, mobile drawer, tablet, footer, skip link
  holding-pages.spec.ts      6 tests: nav coverage, 19 hrefs, Phase 3 holding copy, inquiry pages, overflow, 404
  site-config.spec.ts        2 tests: placeholder guards and configured values
```
Built routes in Phase 3: `/` (draft homepage), the same 18 static holding pages (`/services`, eight `/services/*` pages, `/platforms/{instagram,tiktok,youtube}`, `/work`, `/about`, `/insights`, `/contact`, `/creators`, `/press`), `/_not-found` (404 UI) and `/icon.svg`. The production build reports 22/22 static pages generated.

Phase 3 architectural details:
- **Homepage composition:** `src/app/(site)/page.tsx` composes text-as-data from `src/content/home.ts`; sections carry `data-section` attributes (`hero`, `what-we-do`, `selected-work`, `approach`, `services`, `about`, `closing-cta`) plus a preview strip. It stays a Server Component apart from the existing `Reveal` client islands.
- **Conditional trust/Insights:** homepage filters `testimonials`, `partners` and `awards` from `src/content/trust.ts` to `status === "published"`; all arrays are empty, so no trust modules render. The Insights section is intentionally omitted while no published articles exist; `src/content/insights.ts` is not created yet.
- **Illustrative work:** `illustrativeConcepts` in `home.ts` are capability examples only; they have no slug, client, metric or link and are rendered with “Illustrative concept” and “Capability example only — not a client case.” labels.
- **Media slots:** homepage uses six `MediaFrame` placeholders: `hero-portrait` (4:5), `hero-campaign` (16:9), `work-feature-01` (3:2 wide), `work-feature-02` (4:5), `work-feature-03` (3:2 wide), `capabilities-strategy` (4:5). No `<img>`, `<video>`, `<iframe>`, canvas or play control is rendered.
- **Tests:** `tests/style-frame.spec.ts` and `scripts/capture-phase-2.mjs` were deleted; `capture:phase-3` replaces `capture:phase-2` in `package.json`.

## Phase 4 implementation (actual, 26 December 2026)

Thirteen reserved routes were replaced with reusable draft templates driven by typed draft content; the five remaining routes (`/work`, `/insights`, `/contact`, `/creators`, `/press`) stay holding pages. Shared shell, fonts, client boundaries and homepage continue unchanged except for wording harmonization.

```text
src/app/(site)/
  services/page.tsx                                  ServiceHub wrapper
  services/{influencer-campaigns,creator-sourcing,content-production,paid-social,ambassadors-affiliates,events-activations,process,measurement}/page.tsx  ServiceDetail wrappers
  platforms/{instagram,tiktok,youtube}/page.tsx      PlatformDetail wrappers
  about/page.tsx                                     AboutPage wrapper
  page.tsx                                           homepage lead/pending-note wording updated
src/components/
  routes/ServiceHub/                                 NEW: hub template + CSS Module
  routes/ServiceDetail/                              NEW: reusable service detail template + CSS Module
  routes/PlatformDetail/                             NEW: reusable platform detail template + CSS Module
  routes/AboutPage/                                  NEW: About template + CSS Module
  routes/PreviewStrip/                               NEW: shared preview strip
  routes/ClosingCta/                                 NEW: shared closing CTA band
  routes/RouteHoldingPage/                           "Holding page · Phase 4", related-action switch trimmed
  ui/Breadcrumbs/                                    NEW: breadcrumb navigation
  ui/Icons.tsx                                       added CheckIcon
  shell/SiteHeader/                                  Phase 4 mega-menu/drawer notes
  shell/SiteFooter/                                  Phase 4 preview note
src/content/
  services.ts                                        NEW: 8 services, 3 groups, serviceHub, models, FAQs, placeholders
  platforms.ts                                       NEW: Instagram, TikTok, YouTube
  about.ts                                           NEW: About story, purpose, beliefs, approach, differentiators
  home.ts                                            service-card titles/labels harmonized
src/types/content.ts                                 service/platform/media/service-group types
src/config/
  navigation.ts                                      comment updated; hrefs unchanged
  route-previews.ts                                  typed holding-page copy for the 5 remaining routes
scripts/
  capture-phase-4.mjs                                NEW: production capture -> docs/screenshots/phase-4/ (23 PNGs)
tests/
  phase-4.spec.ts                                    6 tests: content model + manifest slots, hub, 8 services, 3 platforms, About, overflow
  holding-pages.spec.ts                              6 tests: 19-route coverage, holding pages, inquiry pages, overflow, 404
```

Built routes in Phase 4: `/` (Phase 3 draft homepage), 13 Phase 4 static draft routes (`/services`, eight `/services/*`, `/platforms/{instagram,tiktok,youtube}`, `/about`), 5 static holding pages (`/work`, `/insights`, `/contact`, `/creators`, `/press`), `/_not-found` (404 UI) and `/icon.svg` — 22/22 static pages in the production build.

Phase 4 architectural details:
- **Composition:** templates are Server Components except `Reveal` islands. Route files are thin wrappers that resolve content via `getService(slug)` / `getPlatform(slug)` or import `serviceHub` / `aboutPage`. There are no dynamic `[slug]` routes.
- **Shared UI:** `PreviewStrip` renders the draft-review strip; `Breadcrumbs` renders labelled `<nav aria-label="Breadcrumb">` with `aria-current="page"`; `ClosingCta` renders a labelled CTA band; `Icons` adds `CheckIcon` for inclusion/consideration lists.
- **Media:** each Phase 4 page renders exactly one `MediaFrame` (4:5 `portrait`) keyed to a manifest `pending_approval` slot: `capabilities-strategy` (hub), `service-<slug>` for the 8 services and 3 platforms, and `about-editorial` (About). That makes 19 CSS/SVG placeholders across built pages including the homepage's 6.
- **Honest states:** service pages show a related-work empty state linking `/work`; platform pages show a non-affiliation disclaimer panel; About shows “Pending verified details” and renders partner/testimonial/award blocks only from `status: "published"` trust entries (currently empty). FAQs are static cards, not accordions.
- **Remaining holding pages:** `route-previews.ts` and `RouteHoldingPage` now cover only `/work`, `/insights`, `/contact`, `/creators`, `/press`.
- **Tests/tooling:** `scripts/capture-phase-3.mjs` deleted; `capture:phase-4` added in `package.json`; only `tests/phase-4.spec.ts` and `tests/holding-pages.spec.ts` changed (`homepage`, `shell`, `site-config` pass unchanged).

## Target folder structure (remaining work)
Phases 1–4 currently use `src/app/(site)/`, `src/components/{brand,media,motion,routes,shell,ui}`, `src/content/{home,services,platforms,about,trust}.ts` and `src/config/{navigation,route-previews}.ts`. The tree below is indicative for later phases; create only components/routes required.
```text
101-social/
  docs/
  public/
    media/
      home/
      work/
      services/
      about/
      insights/
      brand/
      videos/
      fonts/
  src/
    app/
      layout.tsx
      page.tsx
      not-found.tsx
      error.tsx
      globals.css
      robots.ts
      sitemap.ts
      services/
        page.tsx
        [slug]/page.tsx
      platforms/[slug]/page.tsx
      work/
        page.tsx
        [slug]/page.tsx
      about/page.tsx
      insights/
        page.tsx
        [slug]/page.tsx
      news/page.tsx
      contact/page.tsx
      creators/page.tsx
      press/page.tsx
      privacy/page.tsx
      terms/page.tsx
      api/inquiries/[kind]/route.ts
    components/
      layout/{Header,DesktopNav,MobileNav,Footer}/
      ui/{Button,Container,Media,Dialog,Accordion,SectionHeading}/
      home/{Hero,Capabilities,FeaturedWork,Approach,ServiceGrid,AboutTeaser,ClosingCTA}/
      work/{WorkGrid,WorkCard,CaseStudyDetail}/
      services/{ServiceDetail,PlatformDetail}/
      forms/{BrandBrief,CreatorApplication,PressInquiry,FormFeedback}/
      motion/{Reveal,VideoPreview}/
    config/site.ts
    content/{services,platforms,work,insights,news,trust}.ts
    lib/{metadata,inquirySchema,inquiryTransport,rateLimit}.ts
    types/content.ts
  tests/{navigation,forms,accessibility,responsive}.spec.ts
  .env.example
  package.json
  package-lock.json
  next.config.ts
  tsconfig.json
  eslint.config.mjs
  playwright.config.ts
```
Directory notation is illustrative; create only components/routes required. Favor small readable modules with adjacent component.module.css files. Use path alias @/* -> src/*.

## Content model (illustrative TypeScript)
```ts
type Status = 'draft' | 'published'
type Media = { src: string; alt: string; width: number; height: number; poster?: string; focalPoint?: string }
type Service = { slug: string; title: string; description: string; status: Status; media?: Media; inclusions: string[]; faqs: { q: string; a: string }[] }
type Metric = { label: string; value: string; scope: string; period: string; evidenceRef: string }
type CaseStudy = { slug: string; title: string; category: string; status: Status; type: 'verified' | 'illustrative'; client?: string; objective: string; approach: string; media: Media[]; metrics?: Metric[] }
type Article = { slug: string; title: string; summary: string; status: Status; publishedAt?: string; author?: string; body: string; media?: Media }
```
Do not publish client name/metrics for illustrative concepts. Validate required field completeness and asset existence before rendering published data.
`site.ts` centralizes brand, site origin, contact and optional socials; `trust.ts` only approved partner logos/quotes/awards; empty arrays suppress corresponding sections.

## Data and API
Use static rendering for approved editorial pages and dynamic Route Handlers for inquiry processing. Use server-side validation (e.g. Zod, or equivalent simple schema) for all form types. Keep transport provider credentials in server-only environment variables. Return typed responses; no secret values or PII in logs. See FORMS.md.

## Development commands
```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run test:e2e
npm run build
npm run audit:media
npm run capture:phase-4
npm start
```
`npm run test:e2e` builds the production bundle and runs Playwright against `next start` on `127.0.0.1:3100`. `npm run audit:media` verifies the manifest against disk and writes `docs/MEDIA-AUDIT.md`. `npm run capture:phase-4` expects a production server on `127.0.0.1:3100` (or `PREVIEW_URL`) and writes the 23 Phase 4 screenshots. Verify build in production mode; use e2e tests against production build where possible. Handle dev and preview environments separately from production.
