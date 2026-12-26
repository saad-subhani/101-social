# Asset plan and local download workflow

Reference: https://hireinfluence.com/. The reference includes creator/campaign photos, work thumbnails, testimonials, logos, videos, icons and recognition graphics. They are not evidence of 101 Social work and must not be copied into a rebranded portfolio.

**Current status (26 December 2026, end of Phase 5):** 37 manifest slots: **2 downloaded fonts** and **35 `pending_approval`**. No photography, video, client logo, testimonial avatar, award, press kit or OG artwork has been downloaded. `npm run audit:media` passes with 0 errors and 0 warnings and writes `docs/MEDIA-AUDIT.md`. `public/media/` contains the category folders (`.gitkeep` in the eight non-font folders) plus `README.md` and the verified `fonts/` files. Built pages use 52 original CSS/SVG “Media pending” placeholder frames (6 on the Phase 3 homepage, 13 across the Phase 4 draft templates, one per page, and 33 across the Phase 5 draft Work, Insights and News routes, all mapped to `pending_approval` manifest slots). All 35 non-font slots are still blocked on owner-approved sources and rights (including creator/model releases, client permission, music rights and any approved original alternatives). The manifest is a slot inventory, not a claim of access or license.

## Workflow step 1 — Inventory (completed in Phase 1)
Review the reference's public page media roles and interactions; record the page URL, required media kind, desired aspect ratio and proposed local path for each relevant slot. Do not extract remote code or bulk-copy entire site. Keep manifest statuses in sync: pending_approval, approved, downloaded, rejected, not_required.
- Request 101 Social logo/wordmark, brand guidelines, portrait/lifestyle campaign imagery, creator clips, work evidence and approvals.
- For reference assets explicitly approved for reuse by the rightsholder, record exact source URL and license/evidence. For everything else use owner-supplied or properly licensed editorial stock. No third-party client logos, testimonial faces, awards or creator likenesses as proof of relationship unless authorized.
- Never fetch protected music or use externally sourced protected soundtracks. Approved silent video or user-supplied authorized media is acceptable; otherwise use posters.

## Phase 2 project work — fonts and audit (historical, 26 December 2026)
- **Fonts downloaded (2 slots):** Manrope variable WOFF2 (Latin normal, 200–800) as `public/media/fonts/manrope.woff2` and Inter variable WOFF2 (Latin normal, 100–900) as `public/media/fonts/inter.woff2`, sourced from Fontsource `5.3.2` packages with HTTP 200 records, byte sizes and SHA-256 hashes in `docs/asset-manifest.json`. Both are SIL OFL 1.1; full license texts are stored beside them as `OFL-Manrope.txt` and `OFL-Inter.txt`, with retrieval notes in `public/media/fonts/README.md`. They are loaded locally through `next/font/local`; no remote font requests are made.
- **Photography/video/logos/proof:** all 35 remaining manifest slots stay `pending_approval`; no files were downloaded to `brand/`, `home/`, `work/`, `services/`, `about/`, `insights/`, `videos/` or `placeholders/`.
- **Placeholders in the Phase 2 style frame (superseded by the Phase 3 homepage):** the `/` visual style frame used original CSS/SVG `MediaFrame` blocks labelled “Media pending” with captions. It rendered no `<img>`, `<video>`, `<iframe>`, play button, client logo or fake work.
- **Audit automation:** `scripts/audit-media.mjs` (`npm run audit:media`) checks statuses, required fields for downloaded slots, file sizes and SHA-256 hashes, absence of pending files on disk and unmanifested files under `public/media`. Running it on 26 December 2026 reported 37 slots / 2 downloaded / 35 pending / 0 errors / 0 warnings and generated `docs/MEDIA-AUDIT.md`. It does not replace human license/release review.
- **Rights decisions still open:** media source model (owned/commissioned vs approved licensed stock), who supplies releases and budgets, exact slot approvals and reference-asset permissions are listed in root `change.md` (D-03).

## Phase 3 project work — homepage placeholders (26 December 2026)
- **Manifest unchanged:** still 37 slots — 2 downloaded fonts and 35 `pending_approval`; no non-font asset was approved, downloaded or added to `public/media/`.
- **Homepage placeholders:** the Phase 3 draft homepage uses six original CSS/SVG `MediaFrame` blocks labelled “Media pending” with captions, tied to manifest slot ids `hero-portrait` (4:5), `hero-campaign` (16:9), `work-feature-01` (3:2 `wide`), `work-feature-02` (4:5), `work-feature-03` (3:2 `wide`) and `capabilities-strategy` (4:5). `MediaFrame` gained the `wide` 3:2 ratio for the work slots. No `<img>`, `<video>`, `<iframe>`, canvas or play control is rendered.
- **Audit re-run:** `npm run audit:media` on 26 December 2026 reported 37 slots / 2 downloaded / 35 pending / 0 errors / 0 warnings and regenerated `docs/MEDIA-AUDIT.md` with Phase 3 homepage wording. `docs/asset-manifest.json` was not modified in Phase 3.
- **No illustrative media:** the three “Selected work” items are labelled illustrative capability concepts with no client, metric, result or borrowed creative.

## Phase 4 project work — service, platform and About placeholders (26 December 2026)
- **Manifest unchanged:** still 37 slots — 2 downloaded fonts and 35 `pending_approval`; no non-font asset was approved, downloaded or added to `public/media/`.
- **Phase 4 placeholders:** each of the 13 Phase 4 draft pages renders exactly one original CSS/SVG `MediaFrame` placeholder labelled “Media pending”, all at 4:5 `portrait`, mapped to its manifest slot: `capabilities-strategy` (services hub), `service-influencer-campaigns`, `service-creator-sourcing`, `service-content-production`, `service-paid-social`, `service-ambassadors-affiliates`, `service-events-activations`, `service-process`, `service-measurement`, `service-instagram`, `service-tiktok`, `service-youtube` and `about-editorial` (About). With the homepage's six placeholders there are 19 across built pages. No `<img>`, `<video>`, `<iframe>`, canvas, play control, client logo or fake work is rendered.
- **Audit re-run:** `npm run audit:media` on 26 December 2026 reported 37 slots / 2 downloaded / 35 pending / 0 errors / 0 warnings and regenerated `docs/MEDIA-AUDIT.md` with Phase 4 wording. `docs/asset-manifest.json` was not modified in Phase 4.
- **Still blocked:** all 35 non-font slots require owner-approved sources, rights and releases before any real media can be added (D-03).

## Phase 5 project work — Work, Insights and News placeholders (26 December 2026)
- **Manifest unchanged:** still 37 slots — 2 downloaded fonts and 35 `pending_approval`; no non-font asset was approved, downloaded or added to `public/media/`.
- **Phase 5 placeholders:** the Phase 5 draft routes render 33 original CSS/SVG `MediaFrame` placeholder frames tied to existing `pending_approval` manifest slots: Work archive 3 card placeholders (`work-feature-01`, `work-feature-02`, `work-feature-03` at 3:2); each of the three case-study detail pages 6 frames (hero `work-feature-0x`, two `work-detail-gallery` frames at 3:2 and 4:5, one `work-detail-video · 16:9` with `reel` art, and two related-card placeholders); Insights index 3 card covers (`insight-cover · 16:9`); each of the three article detail pages 3 frames (cover plus two related covers); News 0 (meaningful empty state). With earlier phases, built routes now render 52 placeholder frames (6 homepage + 13 Phase 4 + 33 Phase 5). No `<img>`, `<video>`, `<iframe>`, canvas, play control, client logo or fake work is rendered.
- **Audit re-run:** `npm run audit:media` on 26 December 2026 reported 37 slots / 2 downloaded / 35 pending / 0 errors / 0 warnings and regenerated `docs/MEDIA-AUDIT.md` with Phase 5 wording. `docs/asset-manifest.json` was not modified in Phase 5.
- **Still blocked:** all 35 non-font slots require owner-approved sources, rights and releases before any real media can be added (D-03).

## Workflow step 2 — Download locally (in progress; fonts downloaded)
For each individual approved URL:
1. Check approval scope covers intended website use. Verify file type, dimensions, reasonable size and source legitimacy.
2. Download through a simple HTTPS request (browser or CLI), respecting terms and restrictions, only the approved exact URL. Do not bypass login, access restrictions, anti-bot mechanisms, or rate limits.
3. Save under public/media/<category> with a descriptive filename. Verify actual bytes/MIME, reject script or suspicious executable payloads. Sanitize SVGs or prefer safe raster images.
4. Record successful HTTP status, local file, byte count, resolution, checksum, date and approval reference in the manifest. If unavailable, leave an explicit pending/failed entry and substitute approved original or placeholder. Do not invent source links or statuses.
5. No runtime remote hotlinks; all site files served locally from the Next.js public folder or approved first-party storage.

Example command (only once `APPROVED_ASSET_URL` and the actual output path are verified):
```bash
mkdir -p public/media/home
curl --fail --location --max-time 30 --proto '=https' --max-filesize 20000000 "$APPROVED_ASSET_URL" -o public/media/home/creator-portrait.original
file public/media/home/creator-portrait.original
sha256sum public/media/home/creator-portrait.original
```
Do not commit credentials or license documents with personal data. Do not run this example against unspecified URLs.

## Workflow step 3 — Prepare assets (pending approved media)
- Prefer WebP/AVIF for photos, preserve originals in staging outside public folder only if needed. Transparent PNG for brand graphics or use verified safe vector assets.
- Use responsive dimensions (480, 768, 1200, 1920 widths as appropriate) and Next image sizes/width/height. Only prioritize the actual hero LCP image; lazy-load below fold. No image distortion.
- Hero portrait 4:5, campaign landscape 16:9, case card 3:2, detail image 16:9 or native portrait, avatars square. Use art-directed crop instead of squeezing.
- Video: web-compatible MP4 (H.264) with poster, optional WebM; remove audio from background-only clips; approved user-initiated reels have accessible controls/captions. Do not autoplay sound. Keep background clips short/compressed; default poster on reduced motion/save-data/slow network.
- Fonts: use local licensed fonts with only necessary woff2 subsets/weights and license documentation.
- Descriptive alt for meaningful images, empty alt for decorative ones. Do not put fake client names in alt text.

## Local directories
```
public/media/
  brand/
  home/
  work/
  services/
  about/
  insights/
  videos/
  fonts/
  placeholders/
```
Use neutral CSS placeholder blocks in dev with “Media pending” if asset missing; production omits optional empty blocks. Do not display fake client/creator content.

## Before release
Validate manifest vs disk, eliminate orphaned/duplicate large assets where safe, inspect licensed content and all responsive crop, assert no external image/video requests, confirm permissions for every used item. Each approved manifest row should include source URL or owner file ID, license scope, file path, size, hash, dimensions and attribution requirement.
