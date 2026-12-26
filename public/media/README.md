# Local media

This folder is the exclusive runtime home for 101 Social media.

**Current status (26 December 2026, end of Phase 5):** 37 manifest slots — **2 downloaded fonts** and **35 `pending_approval`**. No photography, video, client logo, testimonial, award, press kit or OG artwork has been downloaded.

- Planned slots, local paths, statuses, sources, hashes and approval fields live in [`docs/asset-manifest.json`](../../docs/asset-manifest.json).
- **Downloaded fonts (2):** `fonts/manrope.woff2` (Manrope variable 200–800, headings) and `fonts/inter.woff2` (Inter variable 100–900, body), both Latin normal WOFF2 from Fontsource `5.3.2` under **SIL OFL 1.1**. License texts are stored beside them as `fonts/OFL-Manrope.txt` and `fonts/OFL-Inter.txt`; retrieval notes and SHA-256 hashes are in `fonts/README.md`. They load locally through `next/font/local`; no remote font requests are made.
- **Do not add any other file here** until the exact approved source, usage rights and releases are recorded in the manifest and verified. The remaining 35 media slots are `pending_approval`.
- Do not copy reference-site images, video, logos, music or client creative. Do not hotlink remote media at runtime.
- The homepage, the Phase 4 draft service, platform and About pages, the Phase 5 draft Work, Insights and News pages, and the remaining holding pages use original CSS/SVG `MediaFrame` placeholders labelled “Media pending”; they render no `<img>`, `<video>`, `<iframe>` or fake work. Phase 5 uses 33 placeholder frames across its routes, bringing built routes to 52 frames (6 homepage + 13 Phase 4 + 33 Phase 5).
- Run `npm run audit:media` after any manifest or file change. It checks manifest/disk consistency, hashes and provenance fields and writes [`docs/MEDIA-AUDIT.md`](../../docs/MEDIA-AUDIT.md); it does not replace human license/release review. Open media decisions are in root [`change.md`](../../change.md).
