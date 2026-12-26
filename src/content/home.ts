import type { ProcessStep } from "@/types/content";

/**
 * Draft homepage copy and capability examples for Phase 3.
 * Everything here is original 101 Social draft content pending owner approval.
 * Case-study examples are capabilities only: no client names, results,
 * metrics or case links are implied.
 */

export type HomePillar = {
  id: string;
  title: string;
  description: string;
  linkLabel: string;
  href: string;
};

export const pillars: HomePillar[] = [
  {
    id: "strategy",
    title: "Creator strategy",
    description:
      "Match the brief to voices your audience already trusts, with clear criteria for fit, craft and brand safety.",
    linkLabel: "Explore creator sourcing",
    href: "/services/creator-sourcing",
  },
  {
    id: "content",
    title: "Content production",
    description:
      "Shape creator-led ideas from first brief to final delivery, with formats built for each channel rather than resized as an afterthought.",
    linkLabel: "Explore content production",
    href: "/services/content-production",
  },
  {
    id: "performance",
    title: "Performance",
    description:
      "Agree what success means up front, then review what resonated, where the data came from and where the next opportunity sits.",
    linkLabel: "Explore measurement",
    href: "/services/measurement",
  },
];

export type HomePlatform = {
  name: string;
  href: string;
};

/** Proposed platform focus shown as plain text links, not partner logos. */
export const proposedPlatforms: HomePlatform[] = [
  { name: "Instagram", href: "/platforms/instagram" },
  { name: "TikTok", href: "/platforms/tiktok" },
  { name: "YouTube", href: "/platforms/youtube" },
];

export type ConceptMediaRatio = "wide" | "portrait";
export type ConceptMediaArt = "landscape" | "portrait";

export type IllustrativeConcept = {
  id: string;
  title: string;
  category: string;
  objective: string;
  media: {
    slot: string;
    label: string;
    ratio: ConceptMediaRatio;
    art: ConceptMediaArt;
  };
};

/**
 * Capability examples only. Titles describe a type of work, not a named
 * campaign, and each item carries no client, metric or case-study link.
 */
export const illustrativeConcepts: IllustrativeConcept[] = [
  {
    id: "product-storytelling",
    title: "Product storytelling",
    category: "Creator-led content",
    objective:
      "Show how a familiar daily routine can feel fresh through a chorus of creator voices.",
    media: {
      slot: "work-feature-01 · 3:2",
      label: "Illustrative concept visual",
      ratio: "wide",
      art: "landscape",
    },
  },
  {
    id: "launch-moments",
    title: "Coordinated launch moments",
    category: "Multi-creator campaign",
    objective:
      "Turn a single announcement into a wave of first-look content built for community sharing.",
    media: {
      slot: "work-feature-02 · 4:5",
      label: "Illustrative concept visual",
      ratio: "portrait",
      art: "portrait",
    },
  },
  {
    id: "always-on-series",
    title: "Always-on creator series",
    category: "Ambassador program",
    objective:
      "Sustain a seasonal story with a small group of creators and a steady content rhythm.",
    media: {
      slot: "work-feature-03 · 3:2",
      label: "Illustrative concept visual",
      ratio: "wide",
      art: "landscape",
    },
  },
];

export const approachSteps: ProcessStep[] = [
  {
    title: "Align on goals",
    description:
      "Agree the audience, ambition, budget and measures before any outreach begins.",
  },
  {
    title: "Find the right voices",
    description:
      "Match creators to the brief on audience fit, craft and brand safety.",
  },
  {
    title: "Build and activate",
    description:
      "Shape the creative, coordinate approvals and launch the work across channels.",
  },
  {
    title: "Learn and optimize",
    description:
      "Review what resonated, document the learnings and improve what comes next.",
  },
];

export type HomeService = {
  id: string;
  title: string;
  outcome: string;
  description: string;
  linkLabel: string;
  href: string;
};

/** Proposed service areas; Phase 4 replaced every target with a draft service page. */
export const proposedServices: HomeService[] = [
  {
    id: "influencer-campaigns",
    title: "Influencer campaigns",
    outcome: "A coordinated campaign built around the right creator mix.",
    description:
      "End-to-end planning and delivery, from the brief and creator selection through approvals and wrap-up.",
    linkLabel: "Explore influencer campaigns",
    href: "/services/influencer-campaigns",
  },
  {
    id: "creator-sourcing",
    title: "Creator & celebrity partnerships",
    outcome: "A shortlist chosen for fit, not follower count alone.",
    description:
      "Research and outreach across creators and talent, with audience, craft and brand-safety criteria agreed up front.",
    linkLabel: "Explore creator partnerships",
    href: "/services/creator-sourcing",
  },
  {
    id: "content-production",
    title: "Content production",
    outcome: "Creator-led content made for the channel it lives on.",
    description:
      "Creative direction, shot-list planning and production support from first idea to delivered assets.",
    linkLabel: "Explore content production",
    href: "/services/content-production",
  },
  {
    id: "paid-social",
    title: "Paid amplification",
    outcome: "Approved creator content, extended through paid media.",
    description:
      "Paid amplification planning for approved assets, with clear access, testing and reporting expectations.",
    linkLabel: "Explore paid amplification",
    href: "/services/paid-social",
  },
  {
    id: "ambassadors-affiliates",
    title: "Ambassador & affiliate programs",
    outcome: "Longer-running creator relationships built to last.",
    description:
      "Program design for ongoing creator partnerships, with clear deliverables, tracking and brand responsibilities.",
    linkLabel: "Explore ambassador programs",
    href: "/services/ambassadors-affiliates",
  },
  {
    id: "events-activations",
    title: "Events & activations",
    outcome: "Live moments creators and communities want to share.",
    description:
      "Planning and creator coverage for launches, experiences and live activations, shaped around the idea.",
    linkLabel: "Explore events & activations",
    href: "/services/events-activations",
  },
];

export const aboutStory: string[] = [
  "101 Social is an influencer marketing agency built on a simple idea: the best campaigns feel like culture, not advertising. We bring brands and creators together through clear thinking, careful craft and a bias for work people actually want to watch.",
  "We work as an extension of brand teams, joining strategy, creator relationships and production in one conversation — and keeping every claim grounded in what the work actually did.",
];

export type HomeBelief = {
  title: string;
  description: string;
};

export const beliefs: HomeBelief[] = [
  {
    title: "Clarity before noise",
    description:
      "A sharp brief and a clear measure make every creative decision easier.",
  },
  {
    title: "Creators as collaborators",
    description:
      "The best work comes when creators help shape the idea, not just perform it.",
  },
  {
    title: "Evidence over hype",
    description:
      "We report what the work did, with the scope, period and limits made plain.",
  },
];
