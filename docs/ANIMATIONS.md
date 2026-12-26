# Motion & interaction specification

All values below are proposed starting points, not measured reference animation values. Motion should guide attention rather than dominate. Use CSS transitions and IntersectionObserver for simple reveal; Motion/GSAP optional only when necessary and approved. One motion system, no duplicate event loops.

## Tokens
- micro: 160ms ease-out (tap, hover, focus)
- standard: 260ms cubic-bezier(.22,.61,.36,1)
- entrance: 500–650ms with ease-out
- stagger: 70ms per child, maximum 280ms total
- Translate reveals up to 16px, opacity only; animate transform/opacity, not expensive layout properties.
- Default content visible if JS fails. Do not hide critical text pending scroll.
- Respect prefers-reduced-motion: instant state transitions, no parallax/autoplay/auto-marquee, no smooth scrolling. Pause nonessential continuous animation when offscreen or tab hidden.

## Components and behavior
| Feature | Desktop | Touch/mobile & keyboard |
|---|---|---|
| Services menu | Disclosure button toggles dropdown; hover can enhance but not open inaccessible content | Tap toggles, Escape closes, click outside closes, keyboard accessible |
| Mobile nav | Not used above menu threshold | Full-height or drawer menu; trap focus only if modal, restore to opener, body scroll lock, Escape/backdrop close |
| Hero media | Local poster visible instantly; optional approved muted inline video after load | Prefer poster on constrained connection/reduced motion; show controls if user starts playback |
| Showreel | Optional modal with autoplay only on explicit request and accessible close | Dialog focus trap, Escape, labeled controls, captions. Stop/unload video on close |
| Work card | Optional preview on hover and focus; transform image <= 1.04 | Poster and explicit link, no hover dependency; avoid accidental playback |
| Section reveal | Once when 15–25% enters viewport | Same or disabled under reduced motion |
| Service links | Color/underline/arrow subtle transition | 44px tap target, focus visible |
| FAQ | Native details/summary or controlled ARIA disclosure; Phase 4 currently renders static visible FAQ cards (no disclosure JS) | Enter/Space toggle when a disclosure exists; never lock focus |
| Filters | Phase 5 uses server-rendered `?category=` links; results update on navigation without JS | Links are keyboard operable with `aria-current="true"`; explicit empty states and results count; page remains meaningful without JS |
| Sticky header | Use CSS sticky and compact state only after threshold | Avoid covering first heading/field; test safe-area and anchor scroll-margin |
| Form progress | Updates progress/summary from entered fields | Announce next step/errors; summary collapsible or on review step |
| Optional logo ribbon | Only if approved partners provided; manual/slow motion with pause | Static wrap in reduced-motion mode or horizontal scroller with controls |

## Implementation details
Use ResizeObserver for layout-aware components only when CSS cannot achieve result; passive scroll listeners and requestAnimationFrame throttle where necessary. Release observers and listeners on unmount. Clean up animations on route change.
Do not use scroll hijacking, custom cursor that suppresses native pointer, infinite loaders, or essential pinned full-screen scroll sequences. Preserve browser history and native scrolling. Avoid animation on every line of text.

## Acceptance
Check repeated open/close/navigation cycles; Escape closes overlays; scroll restored; no document overflow or stuck focus. Test reduced-motion system setting, keyboard, coarse pointer, and slow network. Record device/viewport and actual outcomes in REMAINING_ISSUES.md.

## Implementation (Phases 2–5, 26 December 2026)
- **No motion library:** tokens live in `src/app/globals.css` (`--duration-micro: 160ms`, `--duration-standard: 260ms`, `--duration-entrance: 600ms`, `--ease-out`, `--ease-standard`, `--stagger: 70ms`).
- **Scroll reveal:** `src/components/motion/Reveal` is a client component that starts server-rendered content visible (`static`), then after hydration marks only below-fold blocks `pending` and observes them with `IntersectionObserver` (`threshold: 0.15`, `rootMargin: 0px 0px -6% 0px`). It reveals once with opacity plus a 16px `translate3d` rise over `--duration-entrance`; `delay` is capped at 280ms. If JavaScript is unavailable, `IntersectionObserver` is missing, the block is already in view, or `prefers-reduced-motion: reduce` is set, content stays visible and no pending state is applied. A rAF defers the pending state to satisfy React/ESLint effect rules; the observer and frame are cleaned up on unmount.
- **Phase 3 homepage:** headers, pillars, illustrative concept cards, process steps and service cards are wrapped in `Reveal` with stagger delays capped at 280ms; the process media uses a 70ms delay. No new motion library, scroll-linked animation, autoplay or marquee was added. Link arrow hover nudges are disabled under reduced motion. All motion stays CSS/IntersectionObserver based; homepage reveal coverage is in `tests/homepage.spec.ts`.
- **Phase 4 templates:** the service hub, 8 service pages, 3 platform pages and About page reuse the same `Reveal` on section headers, cards, process steps, FAQ cards and closing blocks, with delays capped at 280ms. FAQs render as static visible cards (no disclosure or accordion JS), and no new motion library, autoplay, marquee, parallax or scroll-linked animation was added. Phase 4 templates introduce no new animation code, so the existing reduced-motion and Reveal checks continue to cover the shared behaviour.
- **Phase 5 templates:** the Work archive, case-study details, Insights index, article details and News page reuse `Reveal` on section headers, cards, steps, article sections and closing blocks with delays capped at 280ms. Category filters are server-rendered internal links (`?category=...`) with `aria-current="true"` and no client-side filter island; filtering updates via normal navigation and works without JavaScript. No new motion library, autoplay, marquee, parallax, video player or scroll-linked animation was added; phase 5 introduces no new animation code, so the existing reduced-motion and Reveal coverage applies.
- **Reduced motion:** global CSS collapses animations/transitions to `0.01ms`, forces `scroll-behavior: auto`, and the Reveal/drawer-specific rules remove transitions/animations. Playwright verifies reveal states and computed durations under emulated reduced motion.
- **Header and overlays:** sticky header compacts after 24px of scroll using a passive scroll listener throttled with `requestAnimationFrame` (`--header-height` → `--header-height-compact` on desktop; mobile stays at the mobile height). Desktop disclosures and the mobile drawer use the 160ms/260ms tokens. The mobile drawer (`< 64rem`) renders as `role="dialog"` with `aria-modal`, focus trap, initial focus on Close, scroll lock, Escape/backdrop/Close-button close and focus return to the opener. No parallax, autoplay video, marquee, scroll hijacking or hover-only content exists.
- **Test evidence:** `tests/homepage.spec.ts` checks reveal with JS (pending → visible), without JS (static/visible) and with reduced motion (static/visible, collapsed transitions, `scroll-behavior: auto`); `tests/shell.spec.ts` checks menu/drawer open/close, Escape, outside click, focus trap/restoration, scroll unlock, compact header and skip link; `tests/phase-4.spec.ts`, `tests/phase-5.spec.ts` and `tests/holding-pages.spec.ts` add Phase 4/5 template/holding-page overflow, error-free rendering, static FAQ coverage, server-rendered filters and no-JS filter/empty-state checks (35 tests passed in 33.7s on the final Phase 5 run). Details and actual results are in `docs/PHASE-LOG.md`; open motion/reel decisions are in root `change.md`.
