import { aboutStory, approachSteps, beliefs } from "@/content/home";
import type { MediaPlaceholder, ProcessStep } from "@/types/content";

/**
 * Phase 4 draft About page content.
 * Purpose, approach and differentiator copy is original draft text pending
 * owner approval. No founder, team, location, award, client or partner claims
 * are made while verified details do not exist.
 */

export type AboutDifferentiator = {
  id: string;
  title: string;
  description: string;
};

export type AboutPageContent = {
  previewLabel: string;
  previewText: string;
  eyebrow: string;
  title: string;
  lead: string;
  story: string[];
  heroMedia: MediaPlaceholder;
  heroNote: string;
  purposeTitle: string;
  purposeLead: string;
  purposeParagraphs: string[];
  purposeStatement: string;
  beliefsTitle: string;
  beliefs: { title: string; description: string }[];
  approachTitle: string;
  approachLead: string;
  approachSteps: ProcessStep[];
  approachNote: string;
  differentiatorsTitle: string;
  differentiatorsLead: string;
  differentiators: AboutDifferentiator[];
  teamNote: string;
  closing: {
    eyebrow: string;
    title: string;
    text: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
    note: string;
  };
};

export const aboutPage: AboutPageContent = {
  previewLabel: "Phase 4 · About page review",
  previewText:
    "Draft About page for owner review. Purpose, approach and differentiators are proposed copy; team, location and proof details stay hidden until verified.",
  eyebrow: "About 101 Social",
  title: "An agency built for the creator era.",
  lead: aboutStory[0] ?? "",
  story: aboutStory.slice(1),
  heroMedia: {
    slot: "about-editorial · 4:5",
    label: "Agency collaboration visual slot",
    ratio: "portrait",
    art: "portrait",
  },
  heroNote:
    "Draft agency story — pending owner approval. Founder, team and location details appear only once confirmed.",
  purposeTitle: "Why 101 Social exists.",
  purposeLead:
    "The best creator work happens when strategy, craft and evidence pull in the same direction.",
  purposeParagraphs: [
    "Too much influencer marketing is assembled in pieces — a strategy deck in one room, creator outreach in another and a report that arrives long after the learning could be useful. We built 101 Social to join those pieces up.",
    "That means starting with the audience and the objective, choosing creators for fit rather than novelty, and treating every campaign as something to learn from. We would rather make fewer promises and keep the ones that matter.",
  ],
  purposeStatement: "Campaigns that feel like culture, not advertising.",
  beliefsTitle: "What we believe.",
  beliefs,
  approachTitle: "Four phases, one clear rhythm.",
  approachLead:
    "A shared working method keeps scope, decisions and reporting visible from the first conversation to the final review. The phase names and descriptions are draft copy awaiting owner approval.",
  approachSteps,
  approachNote:
    "The same phases apply across the proposed service areas, from a single campaign to an ongoing partnership.",
  differentiatorsTitle: "Clear thinking. Careful craft. Honest evidence.",
  differentiatorsLead:
    "Three commitments shape how we scope, make and measure creator work.",
  differentiators: [
    {
      id: "connected",
      title: "One connected team",
      description:
        "Strategy, creator sourcing, production and measurement sit in one conversation, so handovers do not dilute the idea.",
    },
    {
      id: "collaborators",
      title: "Ideas built with creators",
      description:
        "Creators are collaborators from the start. We brief for their voice and audience, not for a script read back to camera.",
    },
    {
      id: "evidence",
      title: "Evidence without theatre",
      description:
        "We report what the work did, with scope, period and limits in plain sight. If something is unverified, we say so.",
    },
  ],
  teamNote:
    "Team members, locations, founding year, partners and awards appear only once verified details and permissions are supplied.",
  closing: {
    eyebrow: "Start a conversation",
    title: "Let's build something worth talking about.",
    text: "Have a launch, a product or a story that needs the right voices? Tell us what you are working on.",
    primaryLabel: "Start a campaign",
    primaryHref: "/contact",
    secondaryLabel: "Explore services",
    secondaryHref: "/services",
    note: "Draft About page. Inquiry pages are holding pages for now — no forms or data collection yet.",
  },
};
