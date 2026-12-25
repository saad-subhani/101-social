# 101 Social

Premium influencer marketing agency website. Phase 1 is complete and awaiting owner review: a running foundation scaffold with a temporary, `noindex` foundation preview at `/`. The public homepage, navigation, production media and inquiry flows are intentionally not built yet. See [`docs/PHASE-LOG.md`](docs/PHASE-LOG.md) for actual test evidence and [`docs/REMAINING_ISSUES.md`](docs/REMAINING_ISSUES.md) for open decisions.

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
npm start
```

`npm run test:e2e` builds the production bundle and runs Playwright against `next start` on `127.0.0.1:3100`.

## Project documentation

All specifications, route plans, decisions, test evidence and open issues live in [`docs/`](docs/README.md). Start with [`docs/README.md`](docs/README.md) and [`docs/PHASE-LOG.md`](docs/PHASE-LOG.md).

## Media policy

Do not add reference-site assets, unlicensed photography, client logos or third-party creative. Planned slots and approval states are tracked in [`docs/asset-manifest.json`](docs/asset-manifest.json). Current production media: none.
