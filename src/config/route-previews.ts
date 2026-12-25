export type RoutePath =
  | "/services"
  | "/services/influencer-campaigns"
  | "/services/creator-sourcing"
  | "/services/content-production"
  | "/services/paid-social"
  | "/services/ambassadors-affiliates"
  | "/services/events-activations"
  | "/services/process"
  | "/services/measurement"
  | "/platforms/instagram"
  | "/platforms/tiktok"
  | "/platforms/youtube"
  | "/work"
  | "/about"
  | "/insights"
  | "/contact"
  | "/creators"
  | "/press";

export type RoutePreview = {
  path: RoutePath;
  title: string;
  family: string;
  summary: string;
  planned: string;
};

/**
 * Honest holding-page copy for routes linked from the shared shell. These
 * pages reserve URLs and let the navigation work without pretending that
 * unfinished content, forms or offerings are live.
 */
export const routePreviews: Record<RoutePath, RoutePreview> = {
  "/services": {
    path: "/services",
    title: "Services",
    family: "Services hub",
    summary:
      "The services overview will bring 101 Social's confirmed offerings together in one clear place.",
    planned:
      "A concise guide to the capabilities the agency actually offers, how engagements are shaped and where to start. No service is presented as available until the owner confirms it.",
  },
  "/services/influencer-campaigns": {
    path: "/services/influencer-campaigns",
    title: "Influencer campaigns",
    family: "Service page",
    summary:
      "This page will explain how 101 Social approaches end-to-end influencer campaigns.",
    planned:
      "Audience and campaign goals, creative direction, creator matching, delivery, approvals and measurement will be covered once the offering and its scope are confirmed.",
  },
  "/services/creator-sourcing": {
    path: "/services/creator-sourcing",
    title: "Creator & celebrity partnerships",
    family: "Service page",
    summary:
      "This page will describe how creator and celebrity partnerships are scoped, sourced and managed.",
    planned:
      "Fit criteria, outreach, negotiation, contracting and coordination will be drafted only after the owner confirms which partnership services 101 Social provides.",
  },
  "/services/content-production": {
    path: "/services/content-production",
    title: "Content production",
    family: "Service page",
    summary:
      "This page will cover creative and creator-led content production, from brief to final delivery.",
    planned:
      "Formats, production stages, review rounds, usage rights and sample work will be added when the service definition and approved examples exist.",
  },
  "/services/paid-social": {
    path: "/services/paid-social",
    title: "Paid amplification",
    family: "Service page",
    summary:
      "This page will outline how approved creator content could be amplified through paid media.",
    planned:
      "Channel planning, access requirements, testing approach and reporting will be documented after the owner confirms the media offer and any platform credentials involved.",
  },
  "/services/ambassadors-affiliates": {
    path: "/services/ambassadors-affiliates",
    title: "Ambassador & affiliate programs",
    family: "Service page",
    summary:
      "This page will explore longer-running creator relationships and partner programs.",
    planned:
      "Ambassador and affiliate models, deliverables, tracking options and brand responsibilities will be added once these service lines are confirmed.",
  },
  "/services/events-activations": {
    path: "/services/events-activations",
    title: "Events & activations",
    family: "Service page",
    summary:
      "This page will cover live and experiential creator activations.",
    planned:
      "Activation formats, creator coverage, on-site roles and production considerations will appear when the experiential offer is approved.",
  },
  "/services/process": {
    path: "/services/process",
    title: "Our process",
    family: "Service page",
    summary:
      "This page will lay out the four working phases: align, find, build and learn.",
    planned:
      "Each phase will explain what happens, what 101 Social needs from a brand and what a team should expect to receive. The homepage previews the four phase names, not the final process copy.",
  },
  "/services/measurement": {
    path: "/services/measurement",
    title: "Reporting & measurement",
    family: "Service page",
    summary:
      "This page will explain which results are measured, where the data comes from and how reporting stays honest.",
    planned:
      "Metric definitions, data sources, reporting cadence and attribution limits will be added once the measurement offer is approved. No benchmark or performance claim is implied.",
  },
  "/platforms/instagram": {
    path: "/platforms/instagram",
    title: "Instagram",
    family: "Platform page",
    summary:
      "This page will outline how 101 Social could work across Instagram content formats.",
    planned:
      "Reels, Stories, feed posts and creator selection considerations will be covered. No partnership, certification or endorsement by Instagram or Meta is implied.",
  },
  "/platforms/tiktok": {
    path: "/platforms/tiktok",
    title: "TikTok",
    family: "Platform page",
    summary:
      "This page will outline how 101 Social could work across TikTok formats.",
    planned:
      "Short-form creative formats, testing ideas and creator considerations will be added after the platform service scope is confirmed. No TikTok partnership is implied.",
  },
  "/platforms/youtube": {
    path: "/platforms/youtube",
    title: "YouTube",
    family: "Platform page",
    summary:
      "This page will outline how 101 Social could work with YouTube creators.",
    planned:
      "Shorts, long-form integrations and production considerations will be covered once the offering is confirmed. No YouTube or Google partnership is implied.",
  },
  "/work": {
    path: "/work",
    title: "Work",
    family: "Work archive",
    summary:
      "This page will hold a filterable archive of approved 101 Social case studies or clearly labelled illustrative concepts.",
    planned:
      "No client names, results, media or quotes appear until they are verified and approved. If no cases are ready at launch, this page will show a meaningful empty state rather than invented work.",
  },
  "/about": {
    path: "/about",
    title: "About",
    family: "About 101 Social",
    summary:
      "This page will tell the 101 Social story in the agency's own words.",
    planned:
      "Purpose, approach and differentiators will be drafted for owner approval. Team members, locations, founding year, partners and awards are omitted until verified details are supplied.",
  },
  "/insights": {
    path: "/insights",
    title: "Insights",
    family: "Insights index",
    summary:
      "This page will collect original 101 Social articles and practical notes.",
    planned:
      "Articles will be drafted and approved individually. No third-party coverage, reworded competitor articles or placeholder marketing filler is planned for this index.",
  },
  "/contact": {
    path: "/contact",
    title: "Brand inquiry",
    family: "Inquiry experience",
    summary:
      "The campaign brief form arrives in a later phase. Nothing is collected on this holding page.",
    planned:
      "The planned three-step brief will cover contact details, campaign needs and a review step. It will only be enabled once recipient routing, privacy terms and delivery are configured and tested.",
  },
  "/creators": {
    path: "/creators",
    title: "Creator application",
    family: "Inquiry experience",
    summary:
      "The creator application arrives in a later phase. Nothing is collected on this holding page.",
    planned:
      "The application will ask for profile details, platforms, niche and market, with clear eligibility criteria and a privacy acknowledgement. Submitting an application will never promise selection or paid work.",
  },
  "/press": {
    path: "/press",
    title: "Press & media",
    family: "Inquiry experience",
    summary:
      "The press inquiry flow and any downloadable media assets arrive later.",
    planned:
      "A short media request form and an approved press kit will appear only when a real contact destination and owner-approved brand assets are ready.",
  },
};
