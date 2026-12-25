# Next.js architecture

## Stack
Next.js App Router + TypeScript + React, CSS Modules + `globals.css`, npm, ESLint, Playwright. Use Vercel for deployment if approved. Prefer plain CSS and minimal dependencies.
Server Components by default. Client components for menus, dialogs, previews, filters/forms and motion. Use next/image and next/link. Do not include reference site JS/CSS or backend.
No CMS, database or auth requested. Keep local typed content files for initial release, add CMS only if owner requests it.

### Pinned Phase 1 versions (25 December 2026)
- Runtime: `next@16.5.3`, `react@19.3.1`, `react-dom@19.3.1`, Node.js `>=20.9.0` (built on 26.1.0).
- Types/tooling: `typescript@6.0.3`, `eslint@9.39.5`, `eslint-config-next@16.5.3`, `@playwright/test@1.66.1`, `@types/node@26.6.12`, `@types/react@19.3.4`, `@types/react-dom@19.3.0`.
- TypeScript stays below 6.1 because `eslint-config-next@16.5.3` declares `<6.1.0` (TypeScript 7 is not used).
- ESLint 9.39.5 is used because ESLint 10 conflicts with peer ranges of plugins bundled inside `eslint-config-next@16.5.3`. `npm ls --all` is clean; ESLint 9 now prints a deprecation notice, tracked in `REMAINING_ISSUES.md`.
- Lockfile committed. No CSS framework, component library, motion library or state library installed.

## Phase 1 implementation (actual)
```text
src/app/
  layout.tsx            root metadata (noindex, nofollow), lang="en"
  page.tsx              temporary foundation preview (Phase 1 only)
  page.module.css       locally scoped original class names
  globals.css           reset, proposed CSS variables, focus/reduced-motion rules
  not-found.tsx         404 UI with recovery link
  error.tsx             client error boundary with reset action
  status.module.css     shared 404/error styles
  icon.svg              provisional original geometric favicon
src/config/site.ts      placeholders + isPlaceholder/isConfiguredValue/getContactHref
src/content/trust.ts    testimonials/partners/awards = [] (approved data only)
src/types/content.ts    typed content model (service, platform, media, FAQ, metric, case study, article, news, trust, team)
public/media/           README + empty directories: brand, home, work, services, about, insights, videos, fonts, placeholders
tests/
  foundation.spec.ts    preview, tokens, placeholders, overflow, 404
  site-config.spec.ts   placeholder/config guard unit tests
```
Built routes in Phase 1: `/` (static preview), `/_not-found` (404 UI) and `/icon.svg`. The models add `navigationLabel`, `group`, `summary`, `outcomes`, `inclusions`, `process`, `Platform` and trust approval fields beyond the illustrative snippets below. `CaseStudy` is a union: verified case studies may include `client` and `metrics`; illustrative concepts cannot. No component, form, API, CMS or database exists yet.

## Target folder structure (remaining work)
```text
101-social/
  docs/
  public/
    media/
      home/
      work/
      services/
      about/
      insights/
      brand/
      videos/
      fonts/
  src/
    app/
      layout.tsx
      page.tsx
      not-found.tsx
      error.tsx
      globals.css
      robots.ts
      sitemap.ts
      services/
        page.tsx
        [slug]/page.tsx
      platforms/[slug]/page.tsx
      work/
        page.tsx
        [slug]/page.tsx
      about/page.tsx
      insights/
        page.tsx
        [slug]/page.tsx
      news/page.tsx
      contact/page.tsx
      creators/page.tsx
      press/page.tsx
      privacy/page.tsx
      terms/page.tsx
      api/inquiries/[kind]/route.ts
    components/
      layout/{Header,DesktopNav,MobileNav,Footer}/
      ui/{Button,Container,Media,Dialog,Accordion,SectionHeading}/
      home/{Hero,Capabilities,FeaturedWork,Approach,ServiceGrid,AboutTeaser,ClosingCTA}/
      work/{WorkGrid,WorkCard,CaseStudyDetail}/
      services/{ServiceDetail,PlatformDetail}/
      forms/{BrandBrief,CreatorApplication,PressInquiry,FormFeedback}/
      motion/{Reveal,VideoPreview}/
    config/site.ts
    content/{services,platforms,work,insights,news,trust}.ts
    lib/{metadata,inquirySchema,inquiryTransport,rateLimit}.ts
    types/content.ts
  tests/{navigation,forms,accessibility,responsive}.spec.ts
  .env.example
  package.json
  package-lock.json
  next.config.ts
  tsconfig.json
  eslint.config.mjs
  playwright.config.ts
```
Directory notation is illustrative; create only components/routes required. Favor small readable modules with adjacent component.module.css files. Use path alias @/* -> src/*.

## Content model (illustrative TypeScript)
```ts
type Status = 'draft' | 'published'
type Media = { src: string; alt: string; width: number; height: number; poster?: string; focalPoint?: string }
type Service = { slug: string; title: string; description: string; status: Status; media?: Media; inclusions: string[]; faqs: { q: string; a: string }[] }
type Metric = { label: string; value: string; scope: string; period: string; evidenceRef: string }
type CaseStudy = { slug: string; title: string; category: string; status: Status; type: 'verified' | 'illustrative'; client?: string; objective: string; approach: string; media: Media[]; metrics?: Metric[] }
type Article = { slug: string; title: string; summary: string; status: Status; publishedAt?: string; author?: string; body: string; media?: Media }
```
Do not publish client name/metrics for illustrative concepts. Validate required field completeness and asset existence before rendering published data.
`site.ts` centralizes brand, site origin, contact and optional socials; `trust.ts` only approved partner logos/quotes/awards; empty arrays suppress corresponding sections.

## Data and API
Use static rendering for approved editorial pages and dynamic Route Handlers for inquiry processing. Use server-side validation (e.g. Zod, or equivalent simple schema) for all form types. Keep transport provider credentials in server-only environment variables. Return typed responses; no secret values or PII in logs. See FORMS.md.

## Development commands
```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run test:e2e
npm run build
npm start
```
Add scripts matching the selected Next.js version and ESLint configuration. Verify build in production mode; use e2e tests against production build where possible. Handle dev and preview environments separately from production.
