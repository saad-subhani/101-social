# 101 Social visual direction — historical, superseded

> **Superseded 28 December 2026:** the owner requested an exact local mirror of `https://hireinfluence.com/` for an authorized hiring demo, explicitly superseding the original-design system below. The mirror uses the reference site’s own captured CSS/fonts/media served locally; this document is retained only as a record of the earlier 101 Social design. See the root [`README.md`](../README.md) and [`change.md`](../change.md).

Build a distinctive editorial agency experience inspired by the premium creator economy: clean layouts, authentic human visuals, expressive large typography and restrained movement. This is an original proposal, not extracted CSS from the reference. Phase 2 implemented the palette and type proposals below as working defaults for the visual style frame; the Phase 3 draft homepage at `/`, the Phase 4 draft service, platform and About templates and the Phase 5 draft Work, Insights and News templates apply them. Sign-off is still pending (see root `change.md`).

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

## Working-default implementation status (Phase 2; applied in the Phase 3 homepage and Phase 4–5 templates)

The Phase 3 draft homepage at `/` (noindex, nofollow), the 13 Phase 4 draft service, platform and About templates and the 11 Phase 5 draft Work, Insights and News templates (noindex, nofollow; all pending owner review) apply these working defaults; the earlier Phase 2 style frame first demonstrated them:

- **Palette:** all eight listed colour tokens are live in `src/app/globals.css`, plus `--accent-strong: #E8FF8F` for accent hover states. Tested contrast pairs: ink/paper 14.96:1, ink/accent 14.03:1, muted/paper 6.13:1, paper/ink 14.96:1, dark-muted/ink 9.83:1, error/paper 6.88:1. Final palette approval is still pending.
- **Typography:** Manrope (headings, variable 200–800) and Inter (body, variable 100–900) are self-hosted Latin normal WOFF2 files loaded with `next/font/local` from `public/media/fonts/`, sourced from Fontsource 5.3.2 under SIL OFL 1.1 with license texts included. The font constants in `src/app/layout.tsx` are named `manrope` and `inter` because Next 16 generates CSS families from the const name. No remote fonts and no italic/extended subsets are included. The h1/h2/h3/body clamps, 44px minimum control height and visible 3px focus ring are implemented. Verification on the Phase 3 homepage at 320–1920px (and the earlier style frame) shows no horizontal overflow and no remote font requests.
- **Wordmark/logo:** the header and footer use an original typographic “101 Social” wordmark with a small citrus square signal; `src/app/icon.svg` remains a provisional geometric 1-0-1 favicon. Neither is an owner-approved final logo.
- **Layout and shape:** container max-width 90rem, fluid gutter `clamp(1rem, 4.3vw, 4.5rem)`, section spacing `clamp(3rem, 8vw, 7rem)`, spacing/token scale and radii are live in `globals.css`. Header heights are `4.75rem` desktop (compact `3.75rem` after 24px scroll) and `3.75rem` mobile. Desktop/menu layout switches at `64rem` (below the proposed 1024px/64rem boundary, matching the 1023px–768px tested tablet state); primary content grids also collapse by `48rem`/`64rem` as needed. Horizontal overflow is tested at 320, 360, 390, 480, 768, 1024, 1280, 1440 and 1920px.
- **Buttons, links and cards:** primary CTA is citrus fill with ink text and 8px radius; secondary actions are minimal text/border links with visible focus; cards and an original “Component sample” block use restrained radii and clear text outside media.
- **Motion:** CSS tokens plus a one-shot opacity/16px translate `Reveal` using `IntersectionObserver`; default content stays visible without JS and under `prefers-reduced-motion: reduce`. No motion library is installed. See `ANIMATIONS.md` for details.
- **Media:** the style frame, the Phase 3 homepage, the 13 Phase 4 draft templates and the 11 Phase 5 draft templates use original CSS/SVG `MediaFrame` placeholders labelled “Media pending” with captions, not borrowed or fake assets. The homepage adds a 3:2 `wide` ratio for work slots and maps six placeholders to manifest ids; each Phase 4 page renders one 4:5 `portrait` placeholder mapped to a `pending_approval` slot; Phase 5 renders 33 placeholder frames across its routes (3:2 work cards, 4:5/16:9 case-study and gallery/cover/reel slots, 16:9 insight covers), bringing the current built pages to 52 placeholder frames (6 homepage + 13 Phase 4 + 33 Phase 5). Actual photography/video/logo guidelines remain blocked on owner decisions and approvals in `change.md`.
- **Consent/analytics:** none exist in Phases 2–5, so no consent banner is rendered.
- **Phase 3 homepage application:** the draft homepage uses white/paper/ink section bands, large balanced Manrope headings, Inter body text, citrus eyebrows/badges/accents with ink text, restrained card radii, text links with arrow motion, and the shared `Reveal` motion. Section grids collapse at `48rem`/`64rem`. Draft copy and proposed services/platforms remain unconfirmed.
- **Phase 4 template application:** the service hub, 8 service pages, 3 platform pages and About page reuse the same tokens, typography, focus styles and `Reveal`. They alternate paper/white/ink section bands (service detail process band and About approach band in ink), use the shared `PreviewStrip`, `Breadcrumbs` and `ClosingCta`, restrained bordered cards for outcomes/inclusions/FAQs, and honest empty states (related-work empty state, non-affiliation disclaimer, pending team panel, hidden empty trust modules). FAQs are static visible cards rather than accordions. All copy and proposed offerings remain draft and unconfirmed.
- **Phase 5 template application:** the Work archive, case-study details, Insights index, article details and News page reuse the same palette, Manrope/Inter hierarchy, focus styles, radii and `Reveal`, with the shared `PreviewStrip`, `Breadcrumbs` and `ClosingCta`. They alternate white/paper/ink section bands (case-study execution band and News closing section in ink), use restrained bordered cards for archive items, article summaries, filters and related links, and original CSS/SVG `MediaFrame` placeholders at 3:2, 4:5 and 16:9. Filters are server-rendered link pills with active/selected treatment and counts (no client filter chrome); illustrative-concept badges, unset-metadata notes, the draft note and the News empty state use quiet paper/white panels rather than decorative badges or invented proof. All Phase 5 copy remains draft and pending owner approval.

Owner approval is required for the palette, typography, wordmark/favicon and any brand guidelines before these become final public brand decisions.
