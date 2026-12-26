# Homepage — original 101 Social experience

**Phase 3 status (26 December 2026; wording harmonized in Phase 4; unchanged in Phase 5):** `/` is the original, `noindex, nofollow` **draft homepage** built from this specification with original draft copy from `src/content/home.ts`, pending owner review. It implements the preview strip, hero, “What we do”, “Selected work” (three labelled illustrative concepts), “How 101 Social can help” process band, service discovery, About story/beliefs, closing CTA and the shared footer. Insights is omitted while no original published articles exist (Phase 5 adds three draft Insights articles on `/insights`, but they remain unapproved drafts, so the homepage Insights section stays omitted pending approval); trust modules stay hidden while the arrays are empty; all six media slots remain honest CSS/SVG “Media pending” placeholders. Phase 4 harmonized the service-card titles “Creator & celebrity partnerships” and “Paid amplification” (and their link labels) with the Phase 4 draft services and updated the section lead and pending note to describe those draft service pages; the heading “Six ways we can help.” is unchanged. The working draft copy and visual defaults are listed in root `change.md`.

Goal: make brand prospects understand the value, see the type of work, and start a campaign brief; creators can find their own application path. Original suggested copy is draft, not a verified claim.

## Section 1 — Global header
Text logo left; desktop nav: Services (grouped submenu), Work, About, Insights; primary CTA “Start a campaign”. Contact menu gives brand, creator and press paths. Set active links, sticky header after first scroll only if not obstructive, compact mobile menu with close button. See ANIMATIONS.md.

## Section 2 — Hero
- Suggested headline: “Make culture your next campaign.”
- Support: “Connect with the right creators, build meaningful content and reach the audiences that matter.” Confirm positioning.
- CTA: “Start a campaign” -> /contact; secondary “Explore our work” -> /work.
- Distinct composition: spacious text panel on warm canvas, one offset portrait creator image and one landscape campaign image or local video tile. Keep important facial features visible. A dark media band can follow, not reproduce the reference hero.
- Optional approved showreel opens accessible modal with player and captions. No showreel -> hide play button; use static poster. No fake playing states.
- Avoid words or artwork suggesting a relationship with an actual celebrity/brand unless proven.

## Section 3 — What we do
Use 3 concise pillars: creator strategy, content production, performance. Each has a one-sentence draft description and link to relevant service route. Full-width statement plus three small supporting editorial images or typography-led cards.
- Approved partner logo strip may appear beneath, only if permission and actual relationships are supplied. Otherwise show service/platform names as text, or omit entirely.

## Section 4 — Selected work
A two-column staggered gallery (desktop), stacked cards (mobile), with three to six approved cases. Each item: image/poster, campaign title, short objective, category and view-case link. Optional hover/focus preview as a supplementary experience, not required to discover details.
- If case data is unavailable show capabilities examples clearly marked “Illustrative concept” without names, results or fabricated campaigns; hide any case detail links to unpublished content.
- Metrics only when substantiated; present value + metric + campaign scope, source and measurement period.
- CTA “View all work” -> /work.

## Section 5 — How 101 Social can help
Editorial split: contextual creator imagery and an ordered list of four phases: Align on goals, Find the right voices, Build and activate, Learn and optimize. Short supporting descriptions, one simple scroll reveal per visible block. CTA /services/process.
No unverified guarantees or claims regarding proprietary scoring/technology.

## Section 6 — Service discovery
Two-by-three grid (desktop) or stacked rows, based on approved offerings: influencer campaigns, creator sourcing, content production, paid social, ambassador/affiliate programs and live activations. Each includes outcome, 1–2 sentences and route link. Cards may be text-forward.
Only enable services that 101 Social actually offers; replace draft examples as needed.

## Section 7 — Trust / agency story
Short original “About 101 Social” story, founder/team imagery only if provided, CTA /about. Render testimonials and awards solely from verified approved data; hide empty modules. Do not include invented stars or award-winning language.

## Section 8 — Insights
Show up to three published original articles if present. Otherwise omit. Link /insights.

## Section 9 — Closing CTA and footer
Large original call to action: “Let’s build something worth talking about.” CTA /contact, alternate /creators for creators. Footer uses approved site navigation, legal and social URLs; mark unfilled business details in development, omit in production. Include current copyright year computed at build/render, no reference marks or links.

## Layout checks
At 360, 390, 768, 1024, 1440 and 1920px: no root overflow, image cropping intentional, headline legible, no blank carousel controls, interaction/fallback correct. Hero must remain useful even if image load or video fails.

## Phase 3 implementation notes (26 December 2026)
- **Sections shipped:** preview strip (“Phase 3 · Homepage review”), hero with two `MediaFrame` placeholders (`hero-portrait` 4:5, `hero-campaign` 16:9), white What we do (3 pillars, proposed platform text chips for Instagram/TikTok/YouTube, no partner strip until approved partners exist), paper Selected work (3 illustrative concepts with `work-feature-01/02/03` placeholders, no case links), ink process band (4 phases + `capabilities-strategy` placeholder), white service discovery (6 proposed service cards + pending note), paper About (story, 3 beliefs, hidden trust modules), closing CTA and shared footer.
- **Phase 4 harmonization:** the six proposed service-card titles now match the Phase 4 draft service names, including “Creator & celebrity partnerships” and “Paid amplification” with updated link labels; the section lead and pending note describe the Phase 4 draft service pages. The heading “Six ways we can help.” is unchanged, and the cards still link to the built Phase 4 service routes.
- **Conditional modules:** testimonials/awards/partners render only from `status: "published"` trust entries and are hidden while empty; Insights is omitted; no data modules are faked.
- **Copy and honesty:** all homepage copy is draft in `src/content/home.ts`; concepts are marked “Illustrative concept” and “Capability example only — not a client case.”; no client names, metrics, results, quotes, awards or team/location claims appear.
- **Verification:** covered by `tests/homepage.spec.ts`; re-verified in the Phase 5 full suite (35 tests passed, 33.7s). Actual results and the 10 Phase 3 captures are recorded in `docs/PHASE-LOG.md` and root `change.md`.
- **Next:** the Phase 4 service/platform/About and Phase 5 Work/Insights/News draft templates are built and awaiting explicit owner approval (see `PHASE-LOG.md`); Phase 6 has not started. This spec remains the reference for any later homepage revision once real content and media are approved.
