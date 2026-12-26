# Change log and open decisions — 101 Social

**Last updated:** 26 December 2026 (end of Phase 4)

**Status:** Phase 4 is implemented and awaiting owner review. Phase 5 has not started and must not start until the owner approves Phase 4.

This is the running record requested by the owner for issues, open decisions and working defaults. Detailed implementation and verification evidence is in [`docs/PHASE-LOG.md`](docs/PHASE-LOG.md), the backlog is in [`docs/REMAINING_ISSUES.md`](docs/REMAINING_ISSUES.md), and media provenance is in [`docs/MEDIA-AUDIT.md`](docs/MEDIA-AUDIT.md).

## Phase 4 changes

### Implemented

- **13 draft templates built from four reusable components** — `/services` (hub), the eight `/services/*` pages, the three `/platforms/*` pages and `/about` are now `noindex, nofollow` draft pages rendered by `ServiceHub`, `ServiceDetail`, `PlatformDetail` and `AboutPage`. Each route file is a thin Server Component wrapper (metadata + template call); there are no dynamic `[slug]` routes. Shared UI lives in `PreviewStrip`, `Breadcrumbs` and `ClosingCta`.
- **Typed draft content** — `src/content/services.ts` (eight services, three service groups, `serviceHub` copy, engagement models, FAQs), `src/content/platforms.ts` (Instagram, TikTok, YouTube) and `src/content/about.ts`; `src/types/content.ts` extended with the service, platform, media-placeholder and service-group types. All copy is original 101 Social draft content pending owner approval; no pricing, timelines, client names, metrics or guarantees are claimed.
- **Services hub (`/services`)** — preview strip, hero, grouped offerings (3 groups, 8 service cards), three proposed engagement models with a pending note, platform-focus cards for Instagram/TikTok/YouTube with a no-logos/no-partnership note, static FAQ cards and closing CTA.
- **Service detail template (8 pages)** — hero with breadcrumbs, outcomes, inclusions, ink process band, honest related-work empty state linking `/work`, static FAQ cards and closing CTA. Process/outcome/FAQ copy comes from each service's typed entry.
- **Platform detail template (3 pages)** — hero with a visible non-affiliation/disclaimer panel, format ideas, creator-selection considerations, related services, static FAQ cards and closing CTA. Platform names appear as plain text only; no logo, partnership or certification is implied.
- **About template (`/about`)** — hero (story, media placeholder), purpose with a statement, three beliefs, ink approach band (four working steps), three differentiators, team/credentials pending panel and closing CTA. Partner, testimonial and award modules render only from `status: "published"` trust entries, which remain empty and hidden.
- **Honest media placeholders** — exactly one `MediaFrame` per Phase 4 page (13 total, all 4:5 portrait): `capabilities-strategy` for the hub, each service and platform's own `service-*` manifest slot, and `about-editorial` for About. No `<img>`, `<video>`, `<iframe>`, play control or fake proof is rendered; `docs/asset-manifest.json` and downloaded media are unchanged.
- **Remaining holding pages** — `src/config/route-previews.ts` now holds only `/work`, `/insights`, `/contact`, `/creators` and `/press`; `RouteHoldingPage` shows “Holding page · Phase 4” and the inquiry pages still collect nothing. `/work` keeps an explicit archive status.
- **Homepage harmonization and shell wording** — homepage service-card titles now read “Creator & celebrity partnerships” and “Paid amplification” (link labels updated to match); homepage section lead and pending note describe Phase 4 draft service pages; the heading “Six ways we can help.” is unchanged. Footer preview note, header mega-menu/drawer notes, 404/error wording and code comments refer to Phase 4 drafts and the five remaining holding pages.
- **Consent approach** — unchanged: no analytics, cookies, third-party embeds or tracking exist in Phase 4, so no consent banner is shown. Any later analytics or embeds require an owner-approved consent approach first.
- **Evidence and tooling** — added `tests/phase-4.spec.ts` (6 tests: content model + manifest slot mapping, hub, 8 service pages, 3 platform pages, About, and overflow at 320–1920px); rewrote `tests/holding-pages.spec.ts` for the 19-route map (6 tests: route coverage, all linked routes, holding page status, inquiry pages, holding overflow, 404); deleted `scripts/capture-phase-3.mjs` and added `scripts/capture-phase-4.mjs` (`capture:phase-4`) capturing 23 PNGs to `docs/screenshots/phase-4/`. `homepage.spec.ts` (5), `shell.spec.ts` (6) and `site-config.spec.ts` (2) are unchanged and still pass.

### Files and routes (summary)

- `src/content/{services,platforms,about}.ts`, `src/types/content.ts`
- `src/components/routes/{ServiceHub,ServiceDetail,PlatformDetail,AboutPage}/` (templates + CSS Modules), `src/components/routes/{PreviewStrip,ClosingCta}/` and `src/components/ui/Breadcrumbs/` (shared draft-page UI), `src/components/routes/RouteHoldingPage/RouteHoldingPage.tsx`, `src/components/ui/Icons.tsx` (added `CheckIcon`)
- `src/app/(site)/services/page.tsx`, the eight `src/app/(site)/services/*/page.tsx` files, the three `src/app/(site)/platforms/*/page.tsx` files, `src/app/(site)/about/page.tsx`
- `src/app/(site)/page.tsx`, `src/content/home.ts`, `src/config/{navigation,route-previews}.ts`, `src/components/shell/{SiteHeader,SiteFooter}`, `src/app/not-found.tsx`, `src/app/globals.css`
- `scripts/capture-phase-4.mjs`, `scripts/audit-media.mjs`, `package.json`
- `tests/{phase-4,holding-pages}.spec.ts`; deleted `scripts/capture-phase-3.mjs`

### Actual checks run

| Command | Result |
|---|---|
| `npm run lint` | Exit 0, no findings |
| `npm run typecheck` | Exit 0, no findings |
| `npm run audit:media` | 37 slots: 2 downloaded (fonts), 35 `pending_approval`, 0 errors, 0 warnings; report written to `docs/MEDIA-AUDIT.md` |
| `npm run test:e2e` | Next.js 16.5.3 production build succeeded (22/22 static pages); **25 Playwright Chromium tests passed (23.1s)** on the final run. The first full run had 24 passed / 1 failed because a hub test expected wording that is not in `serviceHub.modelsNote`; only the test assertion was corrected and the full suite re-run — no app code changed after the build/capture. |
| `npm run capture:phase-4` | Run against `next start` on `127.0.0.1:3100`; unknown route returned HTTP 404; 23 screenshots captured with no browser errors |

Not yet verified: Firefox, WebKit, automated axe scans, real 200% browser zoom, screen-reader smoke, real devices, Lighthouse/performance budgets, full-site or real-media QA, forms/API.

## Working defaults adopted in Phases 2–4 (pending owner sign-off)

| ID | Area | Working default | Owner confirmation needed |
|---|---|---|---|
| W-01 | Palette | `--ink: #17231F`, `--paper: #F7F6F0`, `--white: #FFFFFF`, `--accent: #DDFC67`, `--accent-strong: #E8FF8F` (hover), `--muted: #50605A`, `--line: #D9DED5`, `--dark-muted: #C3CCC3`, `--error: #A12626`. Key tested contrast pairs pass WCAG AA (lowest Phase 2 computed pair 6.13:1; Phase 3 homepage test checks additional hero, dark process, service, platform, pending-note and closing pairs at a ≥4.5:1 threshold). Phase 4 templates reuse the same tokens. | Confirm the palette or supply brand colours/guidelines. |
| W-02 | Typography | Self-hosted **Manrope** headings (variable 200–800) and **Inter** body (variable 100–900), Latin normal subset only, Fontsource `5.3.2` files under SIL OFL 1.1. Loaded via `next/font/local` with local fallbacks. | Confirm typefaces or supply licensed brand fonts; italic/extended subsets are not included. |
| W-03 | Wordmark and favicon | Original text wordmark “101 Social” with a small citrus square signal; provisional geometric 1-0-1 `src/app/icon.svg`. | Approve as-is or supply an owner-approved logo/wordmark and favicon. Neither is presented as an approved final logo. |
| W-04 | Layout and shell | Max container `90rem`, fluid gutter `clamp(1rem, 4.3vw, 4.5rem)`, section spacing `clamp(3rem, 8vw, 7rem)`, breakpoints `480/768/1024/1280/1536px`, menu switches at `64rem`. Sticky header compacts from `4.75rem` to `3.75rem` after 24px scroll. Mobile drawer under `64rem`. Homepage and Phase 4 grids collapse at `44rem`/`48rem`/`52rem`/`56rem`/`60rem`/`68rem` as noted in each CSS Module. | Confirm shell geometry, sticky header behaviour, CTA wording/placement and footer groups. |
| W-05 | Motion | No motion library. CSS tokens (`160ms`, `260ms`, `600ms`) and one-shot `Reveal` (`IntersectionObserver`, 16px rise, stagger cap `280ms`); no JS/reduced motion leaves content visible. Phase 4 templates use `Reveal` on section headers, cards, steps and FAQs; FAQs are static (no accordion JS). | Confirm motion intensity and whether any later video/reel motion is wanted. |
| W-06 | Media | 35 non-font slots remain `pending_approval`; the Phase 3 homepage (6 placeholders), the Phase 4 draft pages (13 placeholders, one per page, all 4:5) and remaining holding pages use original CSS/SVG `MediaFrame` placeholders marked “Media pending” (19 placeholders total across built pages); no stock, reference, client or creator media downloaded. Fonts are the only downloaded assets. | Choose owned/commissioned vs licensed stock model, approve exact slots/sources and supply releases/permissions. |
| W-07 | Consent and tracking | No analytics, cookies, third-party embeds, advertising pixels or consent banner in Phase 4. | Confirm whether analytics/marketing tools are wanted and approve the consent/privacy approach before adding them. |
| W-08 | Indexing and route status | Every route is `noindex, nofollow` (root metadata). 19 page routes exist: `/` draft homepage, 13 Phase 4 draft pages (`/services`, eight `/services/*`, three `/platforms/*`, `/about`) and 5 remaining holding pages (`/work`, `/insights`, `/contact`, `/creators`, `/press`). Navigation/footer link only to built routes. No placeholder contact, social or legal links exist. | Confirm launch route set, real domain/origin, contact/legal details and indexing timing. |
| W-09 | Draft copy | Original draft copy now covers the Phase 3 homepage (`src/content/home.ts`) and Phase 4 service, platform and About pages (`src/content/{services,platforms,about}.ts`): service summaries, outcomes, inclusions, process steps, platform formats, selection considerations, FAQs, About purpose/beliefs/approach/differentiators, CTA labels and holding-page copy. | Approve, revise or replace all copy before public launch. It is not approved final homepage, offering or agency copy. |

## Open decisions for owner

Reply against the IDs below (in chat or by editing this file). Working defaults stay in place until an owner decision is recorded; nothing is promoted to a public claim automatically.

| ID | Question | Why it matters / what is blocked | Current default |
|---|---|---|---|
| D-01 | What is the exact role, relationship and approved placement of **“101digital”**? Confirm spelling and whether it may appear in public copy, metadata, legal name or not at all. | Currently unused in public copy, metadata, legal text and schema. | Not used anywhere public. |
| D-02 | Which service and platform offerings are actually offered? Confirm, rename or remove each reserved route: influencer campaigns, creator & celebrity partnerships, content production, paid amplification, ambassador & affiliate programs, events & activations, process, reporting & measurement, Instagram, TikTok, YouTube. Also confirm the three homepage pillars, six proposed service cards and proposed platform focus (Instagram, TikTok, YouTube). | Phase 4 draft templates make no confirmed offering claims, but publishing/marketing them requires approval; pages must not imply unoffered services, platform partnerships or certifications. | 13 Phase 4 routes render `noindex` draft templates that label offerings as proposed; 5 routes remain holding pages; homepage labels its services/platforms as proposed. |
| D-03 | Media source model: owned/commissioned vs approved licensed stock? Who supplies creator/model releases, client permissions, shoot coverage and budget? Are any reference assets explicitly licensed (only with recorded rightsholder permission)? | Blocks real photography, video, work evidence, press kit and OG artwork (35 pending slots). | 35 slots `pending_approval`; CSS placeholders only (6 on homepage, 13 on Phase 4 pages; total 19 across built pages). |
| D-04 | Final brand identity: approve or replace working palette, Manrope/Inter typography, text wordmark + square signal, provisional favicon and any brand guidelines. | Blocks visual sign-off and public branding; downloaded fonts include license documentation. | Working defaults W-01 to W-03. |
| D-05 | Real business and contact details: legal company name, website domain/origin, email, phone, WhatsApp, address, service regions, office hours, founding year, founder/team, approved social profile URLs. | Drives metadata/canonical origin, contact links, footer, schema and launch eligibility. | Placeholders in `src/config/site.ts`; no contact/social links rendered. |
| D-06 | Legal, privacy and consent: privacy policy, terms, jurisdiction, data processing, analytics/marketing tools, cookie consent needs. Also confirm whether `/news`, `/privacy` and `/terms` are needed at launch (and whether `/work/[slug]` and `/insights/[slug]` detail routes are part of launch). | Blocks legal pages, analytics/consent implementation, launch indexing and certain routes; work/insight detail routes also need approved content. | No legal pages, tracking, cookies or consent banner; `/news`, `/privacy`, `/terms` are not built. |
| D-07 | Inquiry flows: approved provider/CRM and recipient destination for brand, creator and press inquiries, verified sender domain, spam/rate-limit store, privacy acknowledgement wording, allowed markets, budget ranges, creator eligibility, response-time wording and whether uploads are ever needed. | Blocks Phase 6 forms/Route Handlers; no form may report delivery before a real server accepts it. | `/contact`, `/creators`, `/press` are holding pages that collect nothing; no API routes. Phase 4 CTAs link to them without implying a live form. |
| D-08 | Verified proof and trust data: real clients, approved case studies and descriptions, evidence-backed metrics (scope/period/source), testimonials, partners, awards, team members and any named locations. Supply permission references for each. | Blocks real work, about, trust and insights content; unverified items must stay hidden. | Trust arrays empty and their modules hidden; no client names, metrics, awards, testimonials or team/location claims; homepage shows three illustrative capability concepts only; Phase 4 service pages show an empty related-work state linking `/work`; About shows “Pending verified details”; `/work` and `/insights` remain holding pages. |
| D-09 | Editorial copy sign-off: approve or revise the Phase 3 homepage copy and the Phase 4 draft service, platform and About copy (offerings, outcomes, inclusions, process steps, platform formats, FAQs, purpose, beliefs, differentiators, CTA labels) and holding-page copy; supply or approve final Work, Insights, legal and inquiry copy when ready. | Draft copy is original but provisional and may not match the owner's positioning, scope or voice. | W-09 draft copy in `src/content/{home,services,platforms,about}.ts`, `route-previews.ts` and the page templates. |
| D-10 | Navigation and route set: approve the header/footer structure, labels (“Services”, “Work”, “About”, “Insights”, “Contact”), CTA labels, service grouping and whether any reserved routes should be renamed, merged or removed before launch. Confirm whether Insights stays omitted from the homepage until published articles exist. | Prevents treating draft routes/page templates as the final public route map. | 19 built routes as listed in `src/config/navigation.ts` (home + 13 Phase 4 drafts + 5 holding); homepage Insights section omitted while no articles exist; no `/news`, `/privacy` or `/terms`. |
| D-11 | QA scope and tooling: confirm supported browsers (Chromium only so far; Firefox/WebKit?), axe integration, real 200% zoom, screen-reader smoke, real-device testing, performance/Lighthouse budgets and any analytics/CSP implications. | Phases 3–4 are verified on Chromium only; full-site QA is later-phase work. | Chromium Playwright checks only; no claims for Firefox/WebKit, axe, real zoom, screen readers, devices or performance scores. |
| D-12 | ESLint dependency path: keep `eslint@9.39.5` with `eslint-config-next@16.5.3` (clean peer tree but ESLint 9 prints a deprecation notice), or approve a later upgrade once `eslint-config-next` supports ESLint 10 without invalid peer ranges. | Affects tooling maintenance only; no runtime dependency. | Keep current pinned versions. |
| D-13 | Production/deployment plan: Vercel or another host, Node/runtime configuration, environment variables, DNS/domain cutover, preview protection and when to enable indexing. | Required before public launch; no deployment was performed in Phase 4. | None; previews stay `noindex, nofollow`. |

## Known issues and limitations

- `/` remains the Phase 3 **draft homepage** and the 13 Phase 4 routes are **draft service/platform/About pages** awaiting owner approval, with provisional copy and placeholders. The five remaining holding pages (`/work`, `/insights`, `/contact`, `/creators`, `/press`) reserve those URLs and explain status; they are not final content.
- The Phase 4 templates use static FAQs (no accordion JS) and an honest empty related-work state; they do not yet link to real case studies or approved proof.
- `tests/holding-pages.spec.ts` now expects the “Holding page · Phase 4” label only on the five remaining holding routes and 200/noindex/one H1/no forms/no media on all 19 navigation routes; it must be updated deliberately as later pages and forms arrive.
- 35 media/proof slots are blocked on owner approvals and releases. No photography, video, client logos, testimonials, awards, press kit or OG artwork is downloaded or displayed; built pages show 19 CSS/SVG “Media pending” placeholders (6 homepage, 13 Phase 4) and the homepage shows three labelled illustrative capability concepts.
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

### Phase 4 (current)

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

Desktop hero/full pages for the hub, a service page, a platform page and About, plus the hub mobile top, About mobile top, mobile drawer, desktop Services mega-menu, `/work` holding page and 404 were visually reviewed after capture. The capture script confirmed the unknown route returned HTTP 404 and reported no browser console or page errors.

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

Phase 4 is complete subject to owner review of the draft service, platform and About templates and their copy (D-02, D-09, D-10). Phase 5 (per the owner's phase sequence) has not started. **Wait for explicit owner approval before starting Phase 5.** Decisions D-01 to D-13 can be answered incrementally, but D-04, D-05, D-06, D-07 and D-08 should be resolved before any public launch.
