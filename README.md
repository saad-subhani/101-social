# 101 Social local hiring-demo mirror

An authorized, local-only visual mirror of <https://101social.com/> built for a hiring demo. The site runs on the existing Next.js App Router project and serves captured 101 Social pages with locally stored styles, fonts, scripts, images and video.

> **Purpose and authorization:** this repository exists only as the hiring-demo mirror requested by the owner. It is not a production website and should not be published or indexed. Original 101 Social planning documents remain under [`docs/`](docs/README.md) as historical context and do not describe the current implementation.

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3005>.

Production-style run:

```bash
npm run build
npm start
```

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local mirror on port `3005`. |
| `npm run build` | Create the Next.js production build. |
| `npm start` | Serve the production build on port `3005`. |
| `npm run lint` | Run ESLint (mirrored third-party JS is ignored). |
| `npm run typecheck` | Run TypeScript with `--noEmit`. |
| `npm run test:e2e` | Build and run the 9 Playwright Chromium checks against `127.0.0.1:3100`. |
| `npm run mirror:capture` | Optionally re-capture snapshots/assets from the live reference into `src/mirror-pages` and `public/`. |

## How the mirror works

- `src/proxy.ts` intercepts `GET` and `HEAD` page requests and rewrites them to `/api/mirror`, passing the requested path. Static files under `public/` are served directly by Next before the proxy runs.
- `src/app/api/mirror/route.ts` reads `src/mirror-pages/<path>/index.html` and returns it as the page response. Both trailing-slash (`/services/`) and clean (`/services`) URLs resolve to the same snapshot; `skipTrailingSlashRedirect: true` in `next.config.ts` prevents Next from redirecting one form to the other. Unknown or uncaptured paths return a local HTTP 404 page with a link home.
- The two canonical redirects observed on the live reference are preserved with HTTP 301: `/industries/` → `/work/` and `/author/<name>/page/1/` → `/author/<name>/`.
- `src/mirror-pages/` contains **275 captured HTML snapshots** (~48 MB): homepage, services and platform pages, locations, work archive and project case studies, About, Contact, Creators, Press, Fresh, Work/Blog/News indexes, all author archives and pagination, tag archives, blog pagination, sitemap articles/posts and categories.
- `public/wp-content/`, `public/wp-includes/`, `public/cf-fonts/` and `public/vendor/` contain **2,250 locally downloaded runtime files (~934 MB**, dominated by project images and video). Swiper is served locally from `/vendor/swiper-bundle.min.js`. `mirror-manifest.json` tracks 2,204 referenced assets (2,203 non-empty). The one 0-byte file, `wp-content/plugins/gravityforms/assets/css/dist/theme-components.min.css`, was verified to be 0 bytes on the live reference too.
- Two editorial images from the reference's third-party CDNs were localized under `public/wp-content/uploads/external/`: the REFY founders image (`refy-jess-hunt-jenna-meek.avif`) and the Voice-Swap VST image (`voice-swap-vst.jpg`, recovered from the Internet Archive via wsrv.nl because the original URL now returns 404).

## Local-only behavior

- Tracking and analytics scripts (Google Tag Manager, Jitsu, Clarity, Google Ads, attribution/click-ID capture) were removed from the captured HTML. No page contains tracker snippets or live-origin `101social.com` runtime URLs.
- Cookie consent UI is functional and stored client-side; accepting it hides the banner.
- Navigation mega-menu/drawer, work hover previews, showreel modal/video and the custom cursor are preserved from the reference inline scripts.
- Gravity Forms markup and scripts are kept locally for visual parity. Form actions/AJAX URLs target local paths (`/wp-admin/admin-ajax.php`) and relative `#gf_*` actions, not the live site, and there is no form backend in this demo, so nothing is submitted to 101 Social.
- **reCAPTCHA is mocked locally:** `public/wp-content/plugins/gravityforms/js/recaptcha-local.js` implements the explicit-render API Gravity Forms expects, and `public/wp-content/plugins/gravityforms/images/recaptcha-badge.png` is a capture of the reference's clean "protected by reCAPTCHA" badge. The badge is collapsed to its 70 px logo sliver at `right: -186px` and expands to the full 256×60 badge on hover, matching the reference at desktop width. No Google reCAPTCHA script is loaded and no token is issued, so the 8 form pages produce zero reCAPTCHA console errors and zero external requests.
- **Third-party embeds remain live** exactly as on the reference: Google Maps iframes on `/austin-tx-influencer-marketing-agency/`, `/los-angeles-influencer-marketing-agency/` and `/new-york-city-influencer-marketing-agency/`; a YouTube iframe on `/services/analytics/`; and Instagram's `embed.js` on `/blog/top-digital-creators/`. They send requests to Google/YouTube/Instagram only, never to 101 Social. External editorial/profile hyperlinks in the reference content remain ordinary links.
- The reference's own custom-cursor element is local CSS/JS; no third-party code is involved.

## Performance optimization

The captured homepage originally kept the reference's laggy scroll implementation: four always-on `requestAnimationFrame` loops, per-frame layout reads (`getBoundingClientRect`, `getComputedStyle`, `elementFromPoint`) and a custom wheel listener that hijacked smooth scrolling. Local overrides preserve the same visuals and interactions without those costs:

- **`scripts/mirror/perf/h3-scroll.js`** — cached section bounds; scroll frames are coalesced and only run on demand; only style values that changed are written; card stacking reads are batched; hover-preview dimensions are cached.
- **`scripts/mirror/perf/h3-tick.js`** — native browser scroll (custom wheel hijack removed); shared scroll scheduler; skew decays to 0 and stops its rAF loop; progress bar, rise clip-paths, horizontal pin and skew only update when values change. The marquee skew is applied to a single `.hi-skew` wrapper per row instead of 81 transitioning spans, keeping the 8k–12k-px rows on the compositor.
- **`scripts/mirror/perf/h3-preview.js`** — work hover preview uses delegated `mousemove`/`mouseleave` on `.wl` and `closest` instead of a global `mousemove` + `elementFromPoint` probe; rAF stops once the follower settles.
- **`scripts/mirror/perf/h3-credit.js`** — scroll-driven hero credit/image translation replaces the always-on rAF loop; writes only on change.
- **`public/wp-content/themes/101 Social/js/custom.js`** — custom cursor updates are rAF-coalesced `translate3d` with `will-change: transform`; the header admin-bar offset is only written when it changes and no longer re-read on every scroll.
- **`scripts/mirror/optimize.mjs`** — applies the script overrides and marquee `hi-skew` CSS to captured homepage HTML; it is imported by `scripts/mirror/capture.mjs` (`rewriteHtml`) so re-captures keep the optimizations. Markers (`/*hi-perf:h3-scroll*/` etc.) make re-application idempotent.

Measured on the local homepage with Chromium CDP CPU throttling at **4×** during a 40-step wheel scroll at 1440×900:

| Metric | Before | After |
|---|---|---|
| Average frame time | 157.6 ms | **37.1–42.0 ms** (2 trials) |
| p50 | 133.3 ms | **33.4 ms** |
| p95 | 333.4 ms | **66.7 ms** |
| Max | 549.9 ms | **133.4 ms** |
| Frames > 50 ms | 145 of 168 | **34–45 of 256–286** |
| Frames > 100 ms | 116 | **2–4** |
| Settled idle frame time (4×) | 16.5 ms (~60 fps) | **16.4 ms (~60 fps)** |

Interaction checks after the changes: custom cursor tracks and expands, work hover preview shows/switches/hides, reel modal opens/plays/closes on Escape, scroll-linked marquee/hero/card states match the reference, `/about/` Swiper autoplay runs at ~60 fps under 4× throttle, and mobile `/services/analytics/` and `/services/specialties/` load with the same reference behavior (including the reference's own analytics click-handler error). Settled homepage screenshots match the live reference at 0.000% pixel difference on 8 of 11 sampled scroll positions; two hero positions differ only because the current live page leaves `imgTranslate` at `19% -4%` due to its `.hzimg` clip-path serialization, while the captured snapshot's intended settled state is `0% 0%` (footer position `y=11400` had a 0.076% timing diff).

## Verification

Latest full verification on 28 December 2026 against the running mirror on `http://localhost:3005` and the live reference:

| Check | Result |
|---|---|
| `npm run lint` | Pass (0 errors; mirrored assets ignored) |
| `npm run typecheck` | Pass |
| `npm run test:e2e` | Build passes; **9/9 Playwright Chromium tests pass** (22.2s after performance work) |
| Static asset audit (275 pages) | **0 missing HTML-referenced assets** across 2,215 unique asset refs; **0 missing CSS refs**; 0 external CSS refs; 0 tracker hits; 0 live-origin strings. Only 0-byte file matches the live reference's 0-byte file. |
| Link audit (278 unique internal targets) | Local status matches the live reference on every target (0 mismatches). Both expected non-200s match the reference: the two 301 redirects above and `/cdn-cgi/l/email-protection` (404 on both). |
| Browser audit (all 275 routes, 1440×900) | **275/275 HTTP 200**, **0 failed local requests**, **0 broken local images**. 0 routes with multiple H1s; 43 routes have no H1 and match the reference. |
| Reference parity (275 routes) | All 275 live routes return 200; **0 title mismatches**; **0 H1 mismatches**. |
| Visual comparison | 20 desktop + 7 mobile representative routes: all page heights match except `/blog/top-digital-creators/` (dynamic Instagram embed height). Final top-state pixel diffs: `/creators/` 0.000%, `/press/` 0.000%, `/blog/what-is-user-generated-content/` 0.000%, `/contact/` 2.58% (animated client-logo marquee only). Differences on `/instagram-influencer-marketing-agency/`, `/content-creation-agency/` and `/services/analytics/` are rotating/auto-scrolling hero media frames. |
| reCAPTCHA pages | All 8 pages load with 0 reCAPTCHA console errors, 0 external requests and the local badge visible; hover expansion verified. |
| Homepage scroll performance | Under 4× CPU throttle, average wheel-scroll frame time dropped from 157.6 ms to 37.1–42.0 ms with no page errors; settled idle holds ~60 fps. See [Performance optimization](#performance-optimization). |

Known third-party embed noise (not mirror asset failures):

- `/blog/top-digital-creators/` logs Instagram iframe messages (`Permissions policy violation: unload is not allowed...` ×192 and one `ErrorUtils` message) and has dynamic embed height.
- `/services/analytics/` logs a page error `Cannot read properties of null (reading 'click')` from the YouTube embed; the live reference logs the same error.
- Only 4 routes requested external hosts during the browser audit window (Austin and New York maps, Instagram, YouTube); the Los Angeles map iframe is statically present in the captured HTML but did not request during the audit window.
- Forms initialize cleanly with the local reCAPTCHA shim, but there is no backend; the shim intentionally never issues a token, so submissions cannot leave the browser.

The suite in [`tests/clone.spec.ts`](tests/clone.spec.ts) covers:

1. All 275 captured routes return HTTP 200 locally with real page content.
2. Homepage title, sections, hero styles, fonts, lazy images, zero console errors, zero failed responses and zero external requests.
3. Key pages (services, about, work, case study, contact, blog, news, creators, press, platform/location pages, article/news details) match captured titles, headings and layout structure; clean and trailing-slash URLs both work.
4. Cookie notice, Services dropdown, header navigation, work hover preview switching and showreel modal/video.
5. Mobile 390×844 homepage layout and drawer at the reference breakpoint.
6. Reference canonical redirects (`/industries/` and `/author/.../page/1/`).
7. Local reCAPTCHA badge behavior, hover expansion and zero Google requests on `/contact/`.
8. Contact/Creators/Press forms stay local and never target the live site.
9. Unknown routes return the local 404 page and its home link works.

## Re-capturing (optional)

`npm run mirror:capture` runs [`scripts/mirror/capture.mjs`](scripts/mirror/capture.mjs) using the route list in [`scripts/mirror/pages.txt`](scripts/mirror/pages.txt) (275 routes; override with the `MIRROR_PAGES` environment variable, one path per line). It fetches pages and referenced assets from the live reference, rewrites the HTML for local use (including the local reCAPTCHA shim, the two localized editorial images, the tracking strips listed above and the performance overrides described under [Performance optimization](#performance-optimization)), and writes `mirror-manifest.json`.

Only run it if you intentionally want to refresh the snapshot: it contacts `https://101social.com/` and overwrites `src/mirror-pages/` and asset files under `public/`. The capture script reuses existing local assets and writes the manifest only for the pages in that run; run it with the full `pages.txt` for a complete refresh.

## Repository notes

- The previous 101 Social React pages/routes and docs are left in place as historical work but are unreachable through the proxy while the mirror is active.
- The mirror assets are large (~934 MB). Avoid committing them to git unless large-file storage is intended.
- `AGENTS.md` is generated by `next dev`; it is not part of the mirror implementation.
- Specifications that predate the mirror decision live in [`docs/`](docs/README.md); the decision is recorded in [`change.md`](change.md).
