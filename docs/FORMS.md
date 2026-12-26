# Inquiry workflows

**Phase 5 status (26 December 2026):** no forms or API routes exist. `/contact`, `/creators` and `/press` remain `noindex` holding pages and collect nothing, explicitly stating that no data is collected; Phase 4 and Phase 5 draft page CTAs and the homepage CTA link to them without implying a live form. None of the Phase 4 service/platform/About templates or Phase 5 Work/Insights/News templates contains fields, uploads or form controls. The provider, recipient, privacy/consent and routing decisions required before building these flows are listed in root `change.md` (D-06, D-07).

Goal: turn brand interest into an actionable brief and provide separate creator and press paths. Use original UI and simpler step counts than reference. Form fields and flows are proposals; confirm recipient, privacy notice, fields, budgets, and allowed markets before going live.

## Brand campaign brief — /contact
A 3-step accessible form:
1. **About you:** name, business email, company, role (optional), website (optional), country/market (optional).
2. **Campaign needs:** campaign goal (awareness, engagement, conversions, other), services of interest (multi-select), intended channels, timing, estimated budget (optional free-text or owner-approved ranges), description of product/campaign.
3. **Review:** read-only summary, edit any step, optional notes, consent acknowledgement with Privacy link, submit.

UX: persistent progress indicator (“Step 2 of 3”), completed fields summary on desktop, condensed review on mobile. Validate per step and on submit, move focus to first error, show errors next to their fields. Keep input in component state until submission; do not store PII in localStorage by default. On success show a reference ID (if server returns one) and next step; do not promise a response time unless approved. On failure keep entered values and allow retry. Disable duplicate submit while pending.

## Creator application — /creators
- Name, email, public profile URL(s), primary platform(s), creator niche, market/region, audience size (optional), short description, agreement to privacy notice.
- Do not require birth dates, addresses, government paperwork or passwords.
- Minimum eligibility age and actual onboarding criteria pending confirmation; no promises of paid campaigns.
- Submission acknowledgement only, no automatic acceptance.

## Press inquiry — /press
Name, email, publication/organization, request details, optional deadline, privacy acknowledgement. If no active contact destination configured, use clear setup/disabled state in preview. Approved brand kit links can be enabled later.

## API contract (Next.js Route Handler)
POST /api/inquiries/brand | /api/inquiries/creator | /api/inquiries/press
Payload: JSON with whitelisted fields per kind, agreedPrivacy (boolean), optional anti-bot hidden honeypot empty by default.
Response:
- 200/201: { ok: true, referenceId: "..." } only if transport accepted; no sensitive response fields.
- 400: { ok: false, fieldErrors: {field: "Message"}, message: "..." }
- 429: rate limited, include Retry-After if available.
- 503: transport unavailable/not configured; clear message that inquiry has not been sent.
- Other failure: generic safe response, no stack traces or provider credentials.

Use server-only schema validation and safe email formatting. Trim strings; cap text input length (e.g. 2,000 chars notes, 120 chars name, 254 email); cap total payload (e.g. 16 KB), validate allowed URL protocols, reject unknown kinds, reject bad or missing privacy acknowledgement. Honeypot plus distributed rate limiter if publicly deployed (do not rely on in-memory counters across serverless instances). Origin validation/CSRF where applicable. Do not fetch submitted profile URLs on the server.
Initially no uploads or attachments; add only with secure storage, content-type/size checks and explicit approval. No payment processing.

## Transport / setup
Choose a verified mail provider or CRM destination with owner. Store recipient and token in server-only env:
INQUIRY_PROVIDER=
INQUIRY_TO_EMAIL=
INQUIRY_FROM_EMAIL=
INQUIRY_API_KEY=
RATE_LIMIT_STORE_URL=
RATE_LIMIT_STORE_TOKEN=
Use a test adapter only for automated tests and clearly labeled local dev. No fake production success and no endpoint borrowed from the reference. Vercel deployment must have env values and verified delivery. Never send to a placeholder address. Log only generic IDs and status, not submissions or email contents.

## Acceptance
Required validation, invalid address/URL, multi-step next/back, keyboard focus, server validation bypass attempts, 429, network failure, genuine success, duplicate prevention, privacy text, route separation, mobile landscape and narrow widths. Test with synthetic data, never actual prospect details.
