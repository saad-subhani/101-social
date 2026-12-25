# 101 Social

Premium influencer marketing agency website. **Phase 3 is complete and awaiting owner review.** `/` is now an original, `noindex, nofollow` **draft homepage** with honest illustrative sections and CSS/SVG “Media pending” placeholders, inside the shared responsive shell with 18 holding pages for the proposed routes. Production photography, video, client proof, forms and public indexing are intentionally not live yet. See [`docs/PHASE-LOG.md`](docs/PHASE-LOG.md) for actual test evidence, [`change.md`](change.md) for open owner decisions and [`docs/REMAINING_ISSUES.md`](docs/REMAINING_ISSUES.md) for the backlog.

## Requirements

- Node.js 20.9 or newer (built and verified on Node.js 26.1.0)
- npm

## Commands

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
npm run test:e2e
npm run audit:media
npm run capture:phase-3
npm start
```

- `npm run test:e2e` builds the production bundle and runs Playwright against `next start` on `127.0.0.1:3100`.
- `npm run audit:media` checks `docs/asset-manifest.json` against disk and writes [`docs/MEDIA-AUDIT.md`](docs/MEDIA-AUDIT.md).
- `npm run capture:phase-3` captures the ten Phase 3 screenshots while a production server is running on `127.0.0.1:3100` (override with `PREVIEW_URL`).

## Project documentation

All specifications, route plans, decisions, test evidence and open issues live in [`docs/`](docs/README.md). Start with [`docs/README.md`](docs/README.md), [`docs/PHASE-LOG.md`](docs/PHASE-LOG.md) and [`change.md`](change.md).

## Media policy

Do not add reference-site assets, unlicensed photography, client logos or third-party creative. Planned slots and approval states are tracked in [`docs/asset-manifest.json`](docs/asset-manifest.json). As of Phase 3, the only downloaded assets are two open-source variable fonts (Manrope and Inter under SIL OFL 1.1) in `public/media/fonts/`; all 35 photography, video, logo, proof and OG slots remain `pending_approval`. The homepage and holding pages use original CSS/SVG “Media pending” placeholders. Current approved production media: none.
