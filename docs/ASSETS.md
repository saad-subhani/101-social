# Asset plan and local download workflow

Reference: https://hireinfluence.com/. The reference includes creator/campaign photos, work thumbnails, testimonials, logos, videos, icons and recognition graphics. They are not evidence of 101 Social work and must not be copied into a rebranded portfolio.

**Current status (25 December 2026):** no production media downloaded. `public/media/` contains only category folders (`.gitkeep`) and `README.md`; all 37 slots in `asset-manifest.json` remain `pending_approval` and the manifest is unchanged. The provisional favicon and CSS specimens in the Phase 1 preview are original project code, not approved brand media. The manifest is a slot inventory, not a claim of access or license. Owner must confirm rights to individual assets (including creator/model releases, client permission, fonts and embedded music rights).

## Phase 1 — Inventory
Review the reference's public page media roles and interactions; record the page URL, required media kind, desired aspect ratio and proposed local path for each relevant slot. Do not extract remote code or bulk-copy entire site. Keep manifest statuses in sync: pending_approval, approved, downloaded, rejected, not_required.
- Request 101 Social logo/wordmark, brand guidelines, portrait/lifestyle campaign imagery, creator clips, work evidence and approvals.
- For reference assets explicitly approved for reuse by the rightsholder, record exact source URL and license/evidence. For everything else use owner-supplied or properly licensed editorial stock. No third-party client logos, testimonial faces, awards or creator likenesses as proof of relationship unless authorized.
- Never fetch protected music or use externally sourced protected soundtracks. Approved silent video or user-supplied authorized media is acceptable; otherwise use posters.

## Phase 2 — Download locally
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

## Phase 3 — Prepare assets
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
