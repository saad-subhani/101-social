# Change log and open decisions — 101 Social

**Last updated:** 26 December 2026 (end of Phase 2)  
**Status:** Phase 2 is implemented and awaiting owner review. Phase 3 has not started and must not start until the owner approves Phase 2.

This is the running record requested by the owner for issues, open decisions and working defaults. Detailed implementation and verification evidence is in [`docs/PHASE-LOG.md`](docs/PHASE-LOG.md), the backlog is in [`docs/REMAINING_ISSUES.md`](docs/REMAINING_ISSUES.md), and media provenance is in [`docs/MEDIA-AUDIT.md`](docs/MEDIA-AUDIT.md).

## Phase 2 changes

### Implemented

- **Original visual style frame at `/`** — an editorial `noindex, nofollow` preview, **not the final homepage**. It previews the palette, typography, original CSS/SVG media placeholders, buttons and links, process list, motion notes, closing CTA and footer.
- **Shared responsive shell** — skip link, sticky header, desktop Services mega-menu and Contact disclosure, mobile drawer, active-route styling and config-driven footer.
- **All proposed navigation routes return honest holding pages** — 18 reserved routes under the `(site)` route group (services, platforms, work, about, insights, contact, creators, press). Every linked route is internal and returns HTTP 200, one visible H1, `noindex` and no forms. Unknown routes still return a real 404.
- **Self-hosted typography** — Manrope for headings and Inter for body, both variable Latin normal WOFF2 files loaded with `next/font/local`. No remote font requests. Font files, OFL 1.1 license texts and provenance are under `public/media/fonts/`; `docs/asset-manifest.json` records both as `downloaded`.
- **Media audit and placeholders** — 35 photography/video/logo/OG/proof slots remain `pending_approval`. The style frame uses original CSS/SVG `MediaFrame` placeholders labelled “Media pending” (no images, video, iframes, fake work or play buttons). `npm run audit:media` verifies the manifest against disk and writes `docs/MEDIA-AUDIT.md`.
- **Consent approach** — no analytics, cookies, third-party embeds or tracking exist in Phase 2, so no consent banner is shown. Any later analytics or embeds require an owner-approved consent approach first.
- **Motion without a motion library** — CSS tokens plus a one-shot `Reveal` component using `IntersectionObserver`; content stays visible without JavaScript and under `prefers-reduced-motion: reduce`.
- **Evidence and tooling** — 19 Playwright tests, an expanded Playwright assertion set, `scripts/audit-media.mjs`, `scripts/capture-phase-2.mjs`, and eight refreshed screenshots in `docs/screenshots/phase-2/`.
- **Post-verification fixes** — renamed local font constants to `manrope` and `inter` so Next 16 generated CSS families match the real typefaces; fixed wordmark spacing, 404 alignment and drawer capture timing; refreshed screenshots.

### Files and routes (summary)

- `src/app/layout.tsx`, `src/app/globals.css`, `src/app/not-found.tsx`, `src/app/error.tsx`, `src/app/status.module.css`
- `src/app/(site)/layout.tsx` + CSS, `src/app/(site)/page.tsx` + CSS, and 18 `page.tsx` files for:
  `/services`, `/services/{influencer-campaigns,creator-sourcing,content-production,paid-social,ambassadors-affiliates,events-activations,process,measurement}`, `/platforms/{instagram,tiktok,youtube}`, `/work`, `/about`, `/insights`, `/contact`, `/creators`, `/press`
- `src/components/{brand,media,motion,routes,shell,ui}/…`, `src/config/{navigation,route-previews}.ts`, `src/lib/cx.ts`
- `scripts/{audit-media,capture-phase-2}.mjs`
- `tests/{style-frame,shell,holding-pages,site-config}.spec.ts`
- Deleted Phase 1 temporary files: `src/app/page.tsx`, `src/app/page.module.css`, `tests/foundation.spec.ts`, `public/media/fonts/.gitkeep`

### Actual checks run

| Command | Result |
|---|---|
| `npm run lint` | Exit 0, no findings |
| `npm run typecheck` | Exit 0, no findings |
| `npm run audit:media` | 37 slots: 2 downloaded (fonts), 35 `pending_approval`, 0 errors, 0 warnings; report written to `docs/MEDIA-AUDIT.md` |
| `npm run test:e2e` | Next.js 16.5.3 production build succeeded (22/22 static pages generated); **19 Playwright Chromium tests passed in 37.6s** |
| `npm run capture:phase-2` | Run against `next start` on `127.0.0.1:3100`; 404 route returned HTTP 404; 8 screenshots captured with no browser errors |

Not yet verified: Firefox, WebKit, automated axe scans, real 200% browser zoom, screen-reader smoke, real devices, Lighthouse/performance budgets, full-site or real-media QA.

## Working defaults adopted in Phase 2 (pending owner sign-off)

| ID | Area | Working default | Owner confirmation needed |
|---|---|---|---|
| W-01 | Palette | `--ink: #17231F`, `--paper: #F7F6F0`, `--white: #FFFFFF`, `--accent: #DDFC67`, `--accent-strong: #E8FF8F` (hover), `--muted: #50605A`, `--line: #D9DED5`, `--dark-muted: #C3CCC3`, `--error: #A12626`. Key tested contrast pairs pass WCAG AA (lowest tested 6.13:1). | Confirm the palette or supply brand colours/guidelines. |
| W-02 | Typography | Self-hosted **Manrope** headings (variable 200–800) and **Inter** body (variable 100–900), Latin normal subset only, Fontsource `5.3.2` files under SIL OFL 1.1. Loaded via `next/font/local` with local fallbacks. | Confirm typefaces or supply licensed brand fonts; italic/extended subsets are not included. |
| W-03 | Wordmark and favicon | Original text wordmark “101 Social” with a small citrus square signal; provisional geometric 1-0-1 `src/app/icon.svg`. | Approve as-is or supply an owner-approved logo/wordmark and favicon. Neither is presented as an approved final logo. |
| W-04 | Layout and shell | Max container `90rem`, fluid gutter `clamp(1rem, 4.3vw, 4.5rem)`, section spacing `clamp(3rem, 8vw, 7rem)`, breakpoints `480/768/1024/1280/1536px`, menu switches at `64rem`. Sticky header compacts from `4.75rem` to `3.75rem` after 24px scroll. Mobile drawer under `64rem`. | Confirm shell geometry, sticky header behaviour, CTA wording/placement and footer groups. |
| W-05 | Motion | No motion library. CSS tokens (`160ms`, `260ms`, `600ms`) and one-shot `Reveal` (`IntersectionObserver`, 16px rise, stagger cap `280ms`); no JS/reduced motion leaves content visible. | Confirm motion intensity and whether any later video/reel motion is wanted. |
| W-06 | Media | 35 non-font slots remain `pending_approval`; style frame uses original CSS/SVG placeholders marked “Media pending”; no stock, reference, client or creator media downloaded. Fonts are the only downloaded assets. | Choose owned/commissioned vs licensed stock model, approve exact slots/sources and supply releases/permissions. |
| W-07 | Consent and tracking | No analytics, cookies, third-party embeds, advertising pixels or consent banner in Phase 2. | Confirm whether analytics/marketing tools are wanted and approve the consent/privacy approach before adding them. |
| W-08 | Indexing and route status | Every route is `noindex, nofollow` (root metadata). 19 page routes exist: `/` style frame plus 18 noindex holding pages. Navigation/footer link only to built routes. No placeholder contact, social or legal links exist. | Confirm launch route set, real domain/origin, contact/legal details and indexing timing. |
| W-09 | Draft copy | Style frame uses original draft copy: headline “Make culture your next campaign.”, supporting line, CTA labels (“Start a campaign”, “Explore our work”), four phase names (align, find, build, learn) and honest holding-page copy. | Approve, revise or replace all copy before public launch. It is not final homepage or offering copy. |

## Open decisions for owner

Reply against the IDs below (in chat or by editing this file). Working defaults stay in place until an owner decision is recorded; nothing is promoted to a public claim automatically.

| ID | Question | Why it matters / what is blocked | Current default |
|---|---|---|---|
| D-01 | What is the exact role, relationship and approved placement of **“101digital”**? Confirm spelling and whether it may appear in public copy, metadata, legal name or not at all. | Currently unused in public copy, metadata, legal text and schema. | Not used anywhere public. |
| D-02 | Which service and platform offerings are actually offered? Confirm, rename or remove each reserved route: influencer campaigns, creator & celebrity partnerships, content production, paid amplification, ambassador & affiliate programs, events & activations, process, reporting & measurement, Instagram, TikTok, YouTube. | Holding pages make no offering claims, but real pages must not imply unoffered services, platform partnerships or certifications. | All 18 routes remain `noindex` holding pages only. |
| D-03 | Media source model: owned/commissioned vs approved licensed stock? Who supplies creator/model releases, client permissions, shoot coverage and budget? Are any reference assets explicitly licensed (only with recorded rightsholder permission)? | Blocks real photography, video, work evidence, press kit and OG artwork (35 pending slots). | 35 slots `pending_approval`; CSS placeholders only. |
| D-04 | Final brand identity: approve or replace working palette, Manrope/Inter typography, text wordmark + square signal, provisional favicon and any brand guidelines. | Blocks visual sign-off and public branding; downloaded fonts include license documentation. | Working defaults W-01 to W-03. |
| D-05 | Real business and contact details: legal company name, website domain/origin, email, phone, WhatsApp, address, service regions, office hours, founding year, founder/team, approved social profile URLs. | Drives metadata/canonical origin, contact links, footer, schema and launch eligibility. | Placeholders in `src/config/site.ts`; no contact/social links rendered. |
| D-06 | Legal, privacy and consent: privacy policy, terms, jurisdiction, data processing, analytics/marketing tools, cookie consent needs. Also confirm whether `/news`, `/privacy` and `/terms` are needed at launch (and whether `/work/[slug]` and `/insights/[slug]` detail routes are part of launch). | Blocks legal pages, analytics/consent implementation, launch indexing and certain routes. | No legal pages, tracking, cookies or consent banner; `/news`, `/privacy`, `/terms` are not built. |
| D-07 | Inquiry flows: approved provider/CRM and recipient destination for brand, creator and press inquiries, verified sender domain, spam/rate-limit store, privacy acknowledgement wording, allowed markets, budget ranges, creator eligibility, response-time wording and whether uploads are ever needed. | Blocks Phase 6 forms/Route Handlers; no form may report delivery before a real server accepts it. | `/contact`, `/creators`, `/press` are holding pages that collect nothing; no API routes. |
| D-08 | Verified proof and trust data: real clients, approved case studies and descriptions, evidence-backed metrics (scope/period/source), testimonials, partners, awards, team members and any named locations. Supply permission references for each. | Blocks real work, about, trust and insights content; unverified items must stay hidden. | Trust arrays empty; no client names, metrics, awards, testimonials or team/location claims; `/work` and `/insights` are holding pages. |
| D-09 | Editorial copy sign-off: approve or revise the style frame headline, support line, CTA labels, four process phase names and holding-page copy; supply or approve final service/platform/About/Insights copy when ready. | Draft copy is original but provisional and may not match the owner's positioning. | W-09 draft copy in `/` and `route-previews.ts`. |
| D-10 | Navigation and route set: approve the header/footer structure, labels (“Services”, “Work”, “About”, “Insights”, “Contact”), CTA labels, service grouping and whether any reserved routes should be renamed, merged or removed before real pages are built. | Prevents building real templates for routes the business does not need. | 18 reserved routes as listed in `src/config/navigation.ts`; no `/news`, `/privacy` or `/terms`. |
| D-11 | QA scope and tooling: confirm supported browsers (Chromium only so far; Firefox/WebKit?), axe integration, real 200% zoom, screen-reader smoke, real-device testing, performance/Lighthouse budgets and any analytics/CSP implications. | Phase 2 is verified on Chromium only; full-site QA is later-phase work. | Chromium Playwright checks only; no claims for Firefox/WebKit, axe, real zoom, screen readers, devices or performance scores. |
| D-12 | ESLint dependency path: keep `eslint@9.39.5` with `eslint-config-next@16.5.3` (clean peer tree but ESLint 9 prints a deprecation notice), or approve a later upgrade once `eslint-config-next` supports ESLint 10 without invalid peer ranges. | Affects tooling maintenance only; no runtime dependency. | Keep current pinned versions. |
| D-13 | Production/deployment plan: Vercel or another host, Node/runtime configuration, environment variables, DNS/domain cutover, preview protection and when to enable indexing. | Required before public launch; no deployment was performed in Phase 2. | None; previews stay `noindex, nofollow`. |

## Known issues and limitations

- `/` is an editorial **visual style frame**, not the final homepage. Holding pages reserve routes and explain status; they are not final content, and their shared `RouteHoldingPage` implementation will be replaced as real phases are approved.
- The current Playwright holding-page spec expects the Phase 2 holding labels and no forms on all non-root navigation routes; that test must be updated deliberately as real pages and forms arrive.
- 35 media/proof slots are blocked on owner approvals and releases. No photography, video, client logos, testimonials, awards, press kit or OG artwork is downloaded or displayed.
- No forms, API routes, CMS, database or authentication exist. No personal data is collected.
- No consent banner or tracking exists because no analytics, cookies or third-party embeds are present. Adding any requires D-06 to be resolved first.
- No sitemap, robots file, canonical URLs, Open Graph images or structured data exist; all routes are `noindex, nofollow` until domain and launch content are approved.
- The wordmark, favicon and font choices are provisional working decisions, not approved brand assets.
- Next 16 names local font CSS families after the JavaScript constant, so the constants in `src/app/layout.tsx` are deliberately named `manrope` and `inter`; renaming them changes generated font-family names and should be paired with test updates.
- Automated browser checks are Chromium-only. Firefox/WebKit, axe, real 200% browser zoom, reduced-motion OS settings beyond Playwright emulation, screen readers, real devices and Lighthouse/performance budgets have not been run.
- ESLint 9.39.5 is clean for the current peer tree but prints a deprecation notice; tracked as D-12.
- `npm run audit:media` verifies manifest/disk consistency, hashes and basic provenance fields; it does not replace human legal review of licenses and releases.

## Phase 2 screenshot evidence

Stored under `docs/screenshots/phase-2/` (captured 26 December 2026 from the production build on `http://127.0.0.1:3100`):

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

All eight refreshed captures were reviewed after the wordmark, status-page and drawer-timing fixes. The capture script confirmed the unknown route returned HTTP 404 and reported no browser console or page errors.

## Next gate

Phase 2 is complete subject to owner review. Proposed Phase 3 scope is the original homepage (replacing the style frame at `/` with approved homepage modules, responsive behaviour, honest media states and motion). **Wait for explicit owner approval before starting Phase 3.** Decisions D-01 to D-13 can be answered incrementally, but D-04, D-05, D-06, D-07 and D-08 should be resolved before any public launch.
