# Brand override and placeholders

Last updated: 25 December 2026 (end of Phase 1).

## Owner-provided facts
- Brand display name: **101 Social**.
- Project: agency website connecting influencers/creators and brands.
- Reference: https://hireinfluence.com/ for scope and creative inspiration only; no reference source, class names, copy, clients or media may be reused.
- Required tech: Next.js.
- Content/identity details not supplied: use placeholders, never infer reference company's business information.
- **Originality instruction (25 December 2026):** all code, component names, CSS class names and styling must be authored originally for 101 Social and must not imitate reference source or class names.
- **Optional name “101digital” (25 December 2026):** owner stated “101digital” may be mentioned where needed. Its relationship or role is not specified, so it is not used in public copy, structured data, legal name or metadata yet. Clarify before use.
- **Delivery sequence:** the owner's 10-phase plan takes precedence over the 8-phase table in `SYSTEM-PROMPT.md`. The approved Phase 1 scope is scaffold, foundation config/tokens, route matrix and evidence. The full visual style frame and asset preparation are Phase 2. Only Phase 1 has been approved and executed so far.

## Central config: src/config/site.ts
Use this concept (adapt typing), exact placeholders for development only:
```ts
export const site = {
  name: '101 Social',
  legalName: '[LEGAL COMPANY NAME]',
  tagline: '[APPROVED TAGLINE]',
  origin: '[WEBSITE DOMAIN]',
  email: '[CONTACT EMAIL]',
  phone: '[PHONE NUMBER]',
  whatsapp: '[WHATSAPP NUMBER]',
  location: '[CITY, COUNTRY]',
  address: '[BUSINESS ADDRESS]',
  officeHours: '[OFFICE HOURS]',
  serviceRegions: '[SERVICE REGIONS]',
  foundedYear: '[FOUNDING YEAR]',
  founder: '[FOUNDER NAME]',
  team: [],
  logo: null,
  social: {
    instagram: '[INSTAGRAM URL]',
    tiktok: '[TIKTOK URL]',
    youtube: '[YOUTUBE URL]',
    linkedin: '[LINKEDIN URL]',
    facebook: '[FACEBOOK URL]',
  },
}
```
Use a helper to detect unfilled values (e.g. starts "[" and ends "]"). In production, don't render placeholder phone/email anchors, map embeds, structured data or fake social links. Ask owner to supply valid values; do not guess. No absolute canonical until origin is valid. Do not expose private server recipient credentials.

### Phase 1 implementation of config and guards
- `src/config/site.ts` keeps the exact placeholder object above, typed with `as const`.
- `isPlaceholder(value)` matches fully bracketed strings such as `[CONTACT EMAIL]`.
- `isConfiguredValue(value)` returns true only for non-empty, non-placeholder strings.
- `getContactHref(channel)` supports `email`, `phone` and `whatsapp`; it returns `null` while the matching config value is pending. No contact social anchors are rendered in Phase 1.
- `src/content/trust.ts` exports empty `testimonials`, `partners` and `awards` arrays; trust modules must stay hidden until approved evidence exists.

## Business/content questions for approval
- Confirm main services, markets, agency positioning and operating model; proposed offerings and color/font choices are not confirmed.
- Logo, colors and imagery/brand guidelines; creator photography and showreel permission. Current text wordmark and `src/app/icon.svg` are provisional and not owner-approved brand assets.
- Media approach for Phase 2: owned/commissioned assets versus approved licensed stock; who supplies creator releases, client permissions and font licenses.
- What is “101digital”, and where (if anywhere) should the name appear? Confirm exact spelling, relationship and approval scope.
- Verified real clients, campaign descriptions, approved case-study media, metrics evidence, quotes and awards.
- Founder/team, company legal info, actual contact details, privacy jurisdiction, terms and form routing.
- Budget ranges, inquiry response times, creator eligibility, press/CRM integration.
- Actual domain and hosting environment.

Any data not supplied remains a placeholder/status, not a public claim. Replace draft content with owner-approved original copy. Update configuration and this file as decisions are received.

## Phase 1 decisions (25 December 2026)
- **Scaffold:** Next.js 16.5.3 App Router, React 19.3.1, strict TypeScript 6.0.3, npm and lockfile, CSS Modules + global variables, ESLint flat config, Playwright Chromium only for now.
- **ESLint version:** `eslint@9.39.5` with `eslint-config-next@16.5.3`. ESLint 10 produced invalid peer ranges from plugins bundled with `eslint-config-next`; ESLint 9.39.5 gives `npm ls --all` exit 0. It now prints a deprecation notice; revisit when `eslint-config-next` supports ESLint 10.
- **Temporary preview:** `/` is a `noindex, nofollow` foundation preview with an original preview layout, palette, type specimens, spacing/radius/motion tokens and config status. It is not the homepage and makes no client or performance claims.
- **Tokens:** `src/app/globals.css` adopts the proposed palette, type, spacing, layout, shape, motion and reduced-motion rules from `DESIGN-SYSTEM.md` as provisional values for Phase 2 approval.
- **Fonts:** Manrope (headings) and Inter (body) are only named as proposed first choices with system sans fallbacks. No font files or font packages were installed; self-hosting requires Phase 2 approval.
- **Motion:** no motion library was installed. Only CSS tokens and global reduced-motion rules exist. No scroll-linked hero, hover-only content or copied interaction geometry is permitted.
- **Favicon:** `src/app/icon.svg` is an original geometric 1-0-1 mark created for this project; it is a provisional favicon, not an approved logo or media asset.
- **Content model:** `src/types/content.ts` defines typed models for services, platforms, media, FAQs, metrics, verified/illustrative case studies, articles, news, testimonials, partners, awards and team. Verified case studies may carry client and metrics; illustrative concepts cannot.
- **Media:** all 37 manifest slots remain `pending_approval`; no production media was downloaded, no reference asset was imported, and `public/media/` contains only empty category folders plus README/`.gitkeep`.
- **Indexing:** root metadata remains `noindex, nofollow` through the build phases. Canonicals, sitemap, robots and schema wait for the approved origin and content.
- **Route status:** `/` returns 200; unknown routes return a real 404 through `not-found.tsx`; all other routes in `docs/ROUTE-MATRIX.md` are planned only.
