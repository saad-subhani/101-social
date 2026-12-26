export type RoutePath = "/contact" | "/creators" | "/press";

export type RoutePreview = {
  path: RoutePath;
  title: string;
  family: string;
  summary: string;
  planned: string;
};

/**
 * Honest holding-page copy for the inquiry routes that remain unfinished after
 * Phase 5. Work, insights and news now have draft templates; contact, creator
 * and press still reserve URLs so navigation works without pretending that
 * unfinished forms or inquiry channels are live.
 */
export const routePreviews: Record<RoutePath, RoutePreview> = {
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
