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
| FAQ | Native details/summary or controlled ARIA disclosure | Enter/Space toggle; never lock focus |
| Filters | Immediate grid update; optional short fade on new cards | Selected control announced, results live region |
| Sticky header | Use CSS sticky and compact state only after threshold | Avoid covering first heading/field; test safe-area and anchor scroll-margin |
| Form progress | Updates progress/summary from entered fields | Announce next step/errors; summary collapsible or on review step |
| Optional logo ribbon | Only if approved partners provided; manual/slow motion with pause | Static wrap in reduced-motion mode or horizontal scroller with controls |

## Implementation details
Use ResizeObserver for layout-aware components only when CSS cannot achieve result; passive scroll listeners and requestAnimationFrame throttle where necessary. Release observers and listeners on unmount. Clean up animations on route change.
Do not use scroll hijacking, custom cursor that suppresses native pointer, infinite loaders, or essential pinned full-screen scroll sequences. Preserve browser history and native scrolling. Avoid animation on every line of text.

## Acceptance
Check repeated open/close/navigation cycles; Escape closes overlays; scroll restored; no document overflow or stuck focus. Test reduced-motion system setting, keyboard, coarse pointer, and slow network. Record device/viewport and actual outcomes in REMAINING_ISSUES.md.
