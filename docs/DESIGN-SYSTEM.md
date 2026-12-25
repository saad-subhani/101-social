# 101 Social visual direction — proposed, awaiting owner approval

Build a distinctive editorial agency experience inspired by the premium creator economy: clean layouts, authentic human visuals, expressive large typography and restrained movement. This is an original proposal, not extracted CSS from the reference.

## Palette (CSS variables)
- `--ink: #17231F` deep forest charcoal
- `--paper: #F7F6F0` warm white
- `--white: #FFFFFF`
- `--accent: #DDFC67` electric citrus (use with ink text only)
- `--muted: #50605A` muted text on light backgrounds
- `--line: #D9DED5` separators
- `--dark-muted: #C3CCC3` body text on dark surfaces
- `--error: #A12626`
- Use generous light space and occasional dark media-led sections. Avoid repetitive generic cards, decorative counters, huge badges and unnecessary gradients. Check contrast for all pairs, focus states and disabled states.

## Typography
Use licensed open-source fonts, e.g. Manrope for headlines and Inter for body, self-hosted through next/font/local or approved font files; fall back to system sans. Optional editorial accent font only if approved. Font choices are proposed.
- H1: clamp(2.75rem, 6.6vw, 6.75rem), line-height .98–1.04, weight 700
- H2: clamp(2rem, 4.5vw, 4rem), lh 1.06
- H3: clamp(1.375rem, 2.4vw, 2rem), lh 1.15
- Body: 1rem–1.125rem, lh 1.55–1.7; short paragraphs
- Eyebrows/labels: .75–.875rem, uppercase only when it clarifies section purpose
- Buttons: 1rem, medium/semibold, 44px minimum touch target
- Limit body measure to 55–72 characters; headings should wrap naturally, not overlap imagery.

## Layout
- Mobile-first container: max-width 1440px, fluid gutter clamp(16px, 4.3vw, 72px).
- 12 columns desktop, 8 tablet, 4 mobile; grid gap 16/24/32px.
- Section vertical padding clamp(48px, 8vw, 112px).
- Space tokens: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px.
- Proposed breakpoints: 480, 768, 1024, 1280, 1536px. Use content-driven adjustments rather than matching device-specific dimensions.
- Image ratios: editorial 4:5, widescreen 16:9, work tiles 3:2 and 4:5, avatar 1:1. Use controlled aspect ratios with object-position per asset.
- Primary buttons: citrus fill, dark text, 8px radius. Secondary: minimal border or text with arrow; focus ring visible.
- Work cards: restrained 8–12px radius, clear text outside media; avoid overlays that obscure content.
- Logo: use temporary text-only wordmark “101 Social” in development, replace with owner-approved logo; do not imitate reference mark.

## Responsive rules
- Large desktop: asymmetric image/text grids, no empty oversized gaps. Compact desktop: allow headings to wrap; keep nav legible.
- Tablet: two-column sections if content fits; menu switches at a tested breakpoint.
- Mobile: stacked sections, 16–24px gutter, no horizontal document overflow, legible body sizes, tap-first controls instead of hover-only behavior.
- Use CSS logical properties, rem units for fonts, safe-area padding and native scrolling. Test with 200% zoom.
