# Reference inspection — HireInfluence

Date: 25 December 2026. Method: public search-indexed text and page-link inspection followed by live headless Chromium inspection (Playwright) at 1440×900, 390×844 and widths 320–1920. Observations are functional and creative input only. No reference source scripts, stylesheets or class names were extracted or reused, and reference screenshots remain in a temporary folder outside this project. Suggested tokens or durations in this pack are proposals, not measurements of the reference.

## Observed information architecture

The homepage has service navigation, About, Work, News and Contact; service links lead to campaign management, supporting services, specialties, process, reporting, content creation and social-platform pages. Contact branches to brands, creators and press.

The home page introduces the agency with campaign-oriented media and calls to watch a reel or start a campaign. It includes a brand credibility area, agency summary, featured work with hover previews, testimonials, an explanation of the working approach, a service overview, recognition and contact/footer. These are useful content/function types, not a design template to replicate.

The services index describes a fully managed campaign and categorizes work into strategy/execution, supporting creative and media capabilities, specialization, workflow and measurement. The portfolio links media-led campaign previews to results. The about page focuses on agency background and differentiators. The brand inquiry page uses a structured campaign brief with a progress/summary concept. The creator and press links lead to distinct audiences.

## Reference pages inspected / identified
| URL path at hireinfluence.com | Observed or identified |
|---|---|
| `/` | Homepage content and navigation; live-inspected |
| `/services/` | Service categories and FAQ; live-inspected |
| `/services/campaigns/` | Campaign management, talent, activation; live-inspected |
| `/services/ancillary/` | Paid media, creative production, product gifting; identified in navigation |
| `/services/specialties/` | Channels, industries, talent ranges; identified in navigation |
| `/services/processes/` | Discovery, execution, reporting workflow; identified in navigation |
| `/services/analytics/` | Reporting page; identified in navigation |
| `/content-creation-agency/` | Production offering; identified in navigation |
| `/instagram-influencer-marketing-agency/` | Instagram services; identified in navigation |
| `/work/` | Campaign portfolio and detail links; live-inspected |
| `/work/southwest-airlines/` | Example case-study detail; live-inspected |
| `/about/` | Background and differentiators; live-inspected |
| `/news/` | News aggregation; live-inspected |
| `/contact/` | Structured campaign brief; live-inspected |
| `/creators/` | Creator application; live-inspected |
| `/press/` | Press inquiry; live-inspected |

The homepage navigation also references TikTok and YouTube service pages, privacy and blog. These were not all opened individually; the live measurements below cover only the ten URLs named in the next table.

## Live browser findings

### Page responses and metadata
All ten tested pages returned HTTP 200. No horizontal document overflow was measured on the home page at 320–1920 px or on selected inner templates at 390, 768, 1024 and 1440 px.

| Tested path | HTTP | Metadata observation |
|---|---|---|
| `/` | 200 | Descriptive title, canonical present, `index, follow` |
| `/services/` | 200 | Descriptive title, canonical present, `index, follow` |
| `/services/campaigns/` | 200 | Descriptive title, canonical present, `index, follow` |
| `/work/` | 200 | Generic title (`Work - …`), canonical present |
| `/work/southwest-airlines/` | 200 | Descriptive title, canonical present |
| `/about/` | 200 | Generic title (`About - …`), canonical present |
| `/contact/` | 200 | Descriptive title, canonical present |
| `/creators/` | 200 | Generic title (`Creators - …`), canonical present |
| `/press/` | 200 | Generic title (`Press - …`), `noindex, follow`, no canonical |
| `/news/` | 200 | Generic title (`News - …`), `noindex, follow`, no canonical |

### Header and navigation
- Desktop navigation is visible at 1280 px and above. At 1024 px and below it switches to a full-screen menu overlay with a hamburger toggle.
- At 1440 px, hovering Services opens a measured 400×286 px panel containing 9 links (Campaigns, Ancillary, Specialties, Processes, Analytics, Content Creation, Instagram, TikTok, YouTube). Hovering Contact opens a 160×127 px panel with Brands, Creators and Press.
- The mobile overlay locks body scrolling. Its toggle measured about 58×38 px, with height below the 44 px target. A scripted open left focus on `BODY`; after expanding the Services group, a single `Escape` press did not close the overlay.
- 101 Social must implement stronger accessibility than this: correct disclosure semantics, visible focus management, focus trap/restoration inside the mobile overlay, Escape-to-close, scroll lock release and at least 44 px touch targets. Do not copy the reference panel geometry.

### Homepage interactions and motion
- At 1440 px the hero is dark and dominated by oversized type with an inline clip. A scroll-linked hero expansion was observed; this specific scroll-linked hero treatment is intentionally **not** copied.
- `Watch Reel` opens a modal dialog containing a video (measured about 1200×662 px at 1440). `Escape` pauses playback and collapses the modal. The initial page had no autoplay audio and a poster-first video with `preload="none"`.
- The work list uses large type rows with a hover-triggered image preview and row highlight. Hover-only content is not acceptable as the only access path in 101 Social; planned work cards and links must remain visible and keyboard operable.
- At a scroll depth of 800 px in normal motion mode, the homepage showed 15 running short transform transitions; with reduced motion emulated, none were running. Timing and easing are not replicated; 101 Social motion must pause under `prefers-reduced-motion` and respect reduced-motion tokens already defined in global CSS.

### Functional and content differences
- The work archive is an unfiltered three-column grid. The documented 101 Social category filter is an intentional usability improvement, with an accessible empty state and no-JS fallback.
- The brand contact flow uses four numbered sections, a 13-question progress summary, a sticky brief card, file upload and reCAPTCHA. The creator form collects phone, location, multiple social URLs and a media-kit upload. Press is a short inquiry form with no visible brand kit. News aggregates third-party coverage.
- 101 Social deliberately specifies a simpler brand brief flow, avoids uploads and CAPTCHA dependencies unless approved, and publishes original news only. Do not import reference news coverage, client logos, testimonials, awards, team details or form endpoints.
- Reference claims (client names, Fortune rankings, founding year, offices, metrics, awards and quotes) are third-party facts and must never be reused as 101 Social claims.

## Translate to 101 Social
- Keep the agency customer journeys and tiered information architecture; use original section composition, palette, class names and typography.
- Replace third-party campaign claims with approved 101 Social cases, or an explicitly labelled illustrative capabilities portfolio.
- Show original agency storytelling and clear paths for brands, creators and press.
- Use locally stored authorized creator/editorial imagery and video; do not transplant reference campaigns or assets.
- Manage pages through typed content models instead of duplicating templates; avoid unnecessary legacy routes.
- Centralize unknown business details in `src/config/site.ts`; do not assume a location, team, domain or territory.

## Remaining reference checks
Phase 1 reference checks are complete. Further browser inspection is optional only where a specific future interaction needs clarification; do not extract protected scripts, reuse source/CSS or copy exact visual geometry.
