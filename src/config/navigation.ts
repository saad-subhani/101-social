export type NavigationLink = {
  href: string;
  label: string;
  description?: string;
};

export type NavigationGroup = {
  title: string;
  links: NavigationLink[];
};

/**
 * Navigation targets mirror the planned public route map. Phase 4 shipped the
 * services hub, eight service pages, three platform pages and About as noindex
 * drafts; Phase 5 adds the Work archive and concept detail pages, the Insights
 * index and article detail pages, and a news page linked contextually from
 * Insights (not from this navigation). /contact, /creators and /press remain
 * noindex holding pages. Keep labels and hrefs centralized so the header,
 * mobile drawer, footer and tests cannot drift apart.
 */
export const primaryLinks: NavigationLink[] = [
  { href: "/work", label: "Work" },
  { href: "/101-influence/", label: "101 Influence" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
];

export const serviceMenuGroups: NavigationGroup[] = [
  {
    title: "Campaigns",
    links: [
      { href: "/services/influencer-campaigns", label: "Influencer campaigns" },
      {
        href: "/services/creator-sourcing",
        label: "Creator & celebrity partnerships",
      },
      {
        href: "/services/ambassadors-affiliates",
        label: "Ambassador & affiliate programs",
      },
    ],
  },
  {
    title: "Creative",
    links: [
      { href: "/services/content-production", label: "Content production" },
      { href: "/services/events-activations", label: "Events & activations" },
      { href: "/services/paid-social", label: "Paid amplification" },
    ],
  },
  {
    title: "Strategy",
    links: [
      { href: "/services/process", label: "Our process" },
      { href: "/services/measurement", label: "Reporting & measurement" },
    ],
  },
  {
    title: "Platforms",
    links: [
      { href: "/platforms/instagram", label: "Instagram" },
      { href: "/platforms/tiktok", label: "TikTok" },
      { href: "/platforms/youtube", label: "YouTube" },
    ],
  },
];

export const contactMenuLinks: NavigationLink[] = [
  {
    href: "/contact",
    label: "Brand inquiry",
    description: "Start a campaign brief",
  },
  {
    href: "/creators",
    label: "Creator application",
    description: "Join the creator network",
  },
  {
    href: "/press",
    label: "Press & media",
    description: "Interviews and media requests",
  },
];

export const footerGroups: NavigationGroup[] = [
  {
    title: "Explore",
    links: [
      { href: "/services", label: "Services" },
      { href: "/work", label: "Work" },
      { href: "/about", label: "About" },
      { href: "/insights", label: "Insights" },
    ],
  },
  {
    title: "Capabilities",
    links: [
      { href: "/services/influencer-campaigns", label: "Influencer campaigns" },
      { href: "/services/creator-sourcing", label: "Creator partnerships" },
      { href: "/services/content-production", label: "Content production" },
      { href: "/services/measurement", label: "Measurement" },
    ],
  },
  {
    title: "Start a conversation",
    links: [
      { href: "/contact", label: "Start a campaign" },
      { href: "/creators", label: "Creator applications" },
      { href: "/press", label: "Press & media" },
    ],
  },
];

export const allServiceHrefs: string[] = [
  "/services",
  ...serviceMenuGroups.flatMap((group) => group.links.map((link) => link.href)),
];

export const allNavigationHrefs: string[] = Array.from(
  new Set([
    "/",
    ...primaryLinks.map((link) => link.href),
    ...allServiceHrefs,
    ...contactMenuLinks.map((link) => link.href),
    ...footerGroups.flatMap((group) => group.links.map((link) => link.href)),
  ]),
);
