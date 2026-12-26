export type RoutePath = "/work" | "/insights" | "/contact" | "/creators" | "/press";

export type RoutePreview = {
  path: RoutePath;
  title: string;
  family: string;
  summary: string;
  planned: string;
};

/**
 * Honest holding-page copy for the routes that remain unfinished after Phase 4.
 * Services, platforms and About now have draft templates; these five routes
 * still reserve URLs so navigation works without pretending that unfinished
 * work, articles, forms or inquiry channels are live.
 */
export const routePreviews: Record<RoutePath, RoutePreview> = {
  "/work": {
    path: "/work",
    title: "Work",
    family: "Work archive",
    summary:
      "This page will hold a filterable archive of approved 101 Social case studies or clearly labelled illustrative concepts.",
    planned:
      "No client names, results, media or quotes appear until they are verified and approved. If no cases are ready at launch, this page will show a meaningful empty state rather than invented work.",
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
