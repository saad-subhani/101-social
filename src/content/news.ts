import type { NewsUpdate } from "@/types/content";

/**
 * Phase 5 News page copy and approved-updates collection.
 * No original announcements have been written and approved yet, so the
 * collection is intentionally empty and the page renders a meaningful empty
 * state. Imported coverage and invented milestones are never added here.
 */
export const newsPage = {
  previewLabel: "Phase 5 · News review",
  previewText:
    "Draft news page for owner review. Original announcements appear only once they are real and approved, and no imported coverage or invented milestones are shown.",
  eyebrow: "Newsroom",
  title: "News",
  summary:
    "Original 101 Social announcements, published here only when they are real and approved.",
  description:
    "No updates are live yet. When there is agency news to share — a launch, a partnership or a point of view — it will be written for this page rather than imported from elsewhere.",
  heroNote:
    "Draft news page — pending owner approval. This route is not part of the main navigation.",
  updatesEyebrow: "Updates",
  updatesTitle: "Announcements, only when there is something to say.",
  updatesLead:
    "Only owner-approved, original announcements will appear in this list.",
  emptyEyebrow: "Nothing published yet",
  emptyTitle: "No news updates to share yet.",
  emptyText:
    "We would rather leave this page quiet than fill it with invented milestones or imported coverage. The first original update will appear here once it is written and approved.",
  emptyNote:
    "In the meantime, the Insights archive holds three original draft articles for review.",
  closing: {
    eyebrow: "Start a conversation",
    title: "Have a story worth sharing?",
    text: "For press requests or campaign questions, the inquiry paths are being prepared. Nothing is collected anywhere on this site yet.",
    primaryHref: "/contact",
    primaryLabel: "Start a campaign",
    secondaryHref: "/press",
    secondaryLabel: "Press & media",
    note: "Draft news page for owner review. Inquiry pages remain holding pages — no forms or data collection yet.",
  },
} as const;

/** Approved original announcements. Empty until the owner writes and clears one. */
export const newsUpdates: NewsUpdate[] = [];

export const publishedNewsUpdates: NewsUpdate[] = newsUpdates.filter(
  (update) =>
    update.status === "published" &&
    update.title.trim().length > 0 &&
    update.summary.trim().length > 0 &&
    update.body.trim().length > 0,
);
