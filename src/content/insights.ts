import type { Article } from "@/types/content";

/**
 * Phase 5 draft Insights index and original article content.
 * Everything here is original 101 Social draft copy pending owner approval.
 *
 * No bylines, publication dates, third-party coverage or external sources are
 * attached until the owner approves them. Entries with status "published" are
 * visible in this noindex review preview; every route stays noindex, nofollow.
 */

export const insightsPage = {
  previewLabel: "Phase 5 · Insights review",
  previewText:
    "Draft original articles for owner review. Author names and publication dates stay unset until verified, and every cover slot remains pending approval.",
  eyebrow: "Insights",
  title: "Insights",
  summary:
    "Practical notes on creator partnerships, production and measurement — written for 101 Social, not gathered from anywhere else.",
  description:
    "Three original draft articles are open for review. They are working perspectives rather than published thought leadership: no bylines, publication dates or borrowed coverage are attached until the owner approves them.",
  heroNote:
    "Draft preview — pending owner approval. Every article is original 101 Social copy.",
  panelLabel: "Reading list",
  panelTitle: "Original draft articles",
  panelText:
    "Three categories: strategy and briefs, creator partnerships, and measurement.",
  panelNote: "Author, date and references stay unset until verified.",
  allEyebrow: "Draft articles",
  allTitle: "Three drafts, open for review.",
  filteredEyebrow: "Filtered insights",
  allLead:
    "Each card carries its category and a plain note about the details that are not verified yet.",
  filteredLead:
    "Showing the draft article in this category. Choose All to return to every article.",
  filterLabel: "Filter insights by category",
  metaNote: "Author and date unset until verified",
  newsEyebrow: "Newsroom",
  newsTitle: "Agency news lives on its own page.",
  newsText:
    "Announcements appear only when there is something real and approved to share. The news page explains its current status rather than borrowing coverage or inventing milestones.",
  newsCtaLabel: "Visit news",
  empty: {
    title: "No articles are approved for reading yet.",
    text: "No original articles are ready to show in this index. Rather than borrow coverage, scrape commentary or publish placeholder filler, this page stays open until original writing is approved.",
    note: "If no articles are approved at launch, this meaningful empty state will stay in place.",
  },
  filteredEmpty: {
    title: "Nothing in this category yet.",
    text: "That category has no visible articles in the current index. Choose All to see every draft article.",
    note: "Categories come only from visible articles, so unpublished drafts never appear as filters.",
  },
  detail: {
    previewLabel: "Phase 5 · Article review",
    previewText:
      "Original draft article for owner review. Author, publication date and external references stay unset until verified, and the cover slot remains pending approval.",
    inShortTitle: "In short",
    sectionsLabel: "Article sections",
    draftNote:
      "Draft preview — pending owner approval. Author, publication date and any external references are added only once verified.",
    relatedEyebrow: "Keep reading",
    relatedTitle: "More draft insights",
    relatedLead:
      "Other original draft articles from the review archive, each labelled with its category.",
    backLabel: "All insights",
    backHref: "/insights",
    closing: {
      eyebrow: "Start a conversation",
      title: "Have a brief to put to the test?",
      text: "Tell us what you are launching, who you want to reach and what success would look like. We will help you find a clear place to start.",
      primaryHref: "/contact",
      primaryLabel: "Start a campaign",
      secondaryHref: "/work",
      secondaryLabel: "Explore the work",
      note: "Draft article for owner review. Inquiry pages remain holding pages — no forms or data collection yet.",
    },
  },
  closing: {
    eyebrow: "Start a conversation",
    title: "Have a brief to put to the test?",
    text: "Tell us what you are launching, who you want to reach and what success would look like. We will help you find a clear place to start.",
    primaryHref: "/contact",
    primaryLabel: "Start a campaign",
    secondaryHref: "/work",
    secondaryLabel: "Explore the work",
    note: "Draft insights index for owner review. Inquiry pages remain holding pages — no forms or data collection yet.",
  },
} as const;

export const articles: Article[] = [
  {
    slug: "briefs-that-leave-room",
    title: "A creator brief should leave room to be interesting",
    category: "Strategy & briefs",
    status: "published",
    summary:
      "The brief is where a campaign either invites a creator's best instinct or asks them to read a script. Here is what we would keep fixed — and what we would leave open.",
    keyPoints: [
      "Fix the objective, audience and non-negotiables; leave the framing to the creator.",
      "Explain why the product matters before listing what must be said.",
      "Name the lines that cannot change so everything else can move faster.",
    ],
    cover: {
      slot: "insight-cover · 16:9",
      label: "Article cover slot — A creator brief should leave room to be interesting",
      ratio: "landscape",
      art: "landscape",
    },
    sections: [
      {
        heading: "Start with the job, not the script",
        paragraphs: [
          "A brief has one main job: give a creator enough clarity to make a good decision in every moment of the edit. When it starts with a shot-by-shot script, the creator becomes a mouthpiece and the audience can usually tell.",
          "We would rather describe the job plainly — who this is for, what should be different after someone watches, and what the product genuinely does — then trust the creator to find the most natural way to show it.",
        ],
      },
      {
        heading: "What stays fixed",
        paragraphs: [
          "Some things are not creative choices. They are guardrails that protect the audience and the brand, and they should be stated without ambiguity.",
        ],
        bullets: [
          "The one action a viewer should understand without being told twice.",
          "Claims that need factual or legal sign-off before anything is filmed.",
          "Mandatory disclosures and the approved usage window for paid media.",
          "Any category, competitor or exclusivity limits that apply.",
        ],
      },
      {
        heading: "What the creator should own",
        paragraphs: [
          "Opening, pacing, setting and the exact words belong to the person who knows their audience. A brief that leaves those choices open is not vague; it is deliberately locating the decisions where they will be made best.",
          "If a brand needs a particular line delivered, it helps to explain the reason behind it. Creators can usually make a required phrase feel native when they understand what it is protecting or promising.",
        ],
      },
      {
        heading: "How to tell whether the brief worked",
        paragraphs: [
          "Read the first frame and look away. If a viewer could not say who the post is for or what to do next, the brief was not clear enough. If every creator's draft sounds identical, it was probably too tight.",
          "The aim sits between those failures: several distinct pieces of content that a viewer could still recognise as one campaign.",
        ],
      },
    ],
    relatedSlugs: ["creator-fit-beyond-reach", "measurement-after-the-scroll"],
  },
  {
    slug: "creator-fit-beyond-reach",
    title: "Creator fit is more than a follower count",
    category: "Creator partnerships",
    status: "published",
    summary:
      "Reach tells you how far a post might travel. Fit tells you whether the right people will care — and whether the creator can bring the idea to life.",
    keyPoints: [
      "Audience context matters more than a single follower number.",
      "Craft and working style decide whether the final content is worth watching.",
      "Brand-safety checks belong in the shortlist, not after the contract.",
    ],
    cover: {
      slot: "insight-cover · 16:9",
      label: "Article cover slot — Creator fit is more than a follower count",
      ratio: "landscape",
      art: "landscape",
    },
    sections: [
      {
        heading: "What reach can and cannot tell you",
        paragraphs: [
          "Reach is a useful first filter for scale, and a poor final one. Two creators with the same followers can have completely different audiences, rhythms and levels of trust.",
          "We would look at who actually comments and saves, whether the audience matches the people you want to serve, and whether sponsored work sits comfortably beside the creator's usual posts.",
        ],
      },
      {
        heading: "Read the room, not just the grid",
        paragraphs: [
          "Recent posts, long-form videos, live moments and community replies all show different sides of a creator's relationship with their audience. Looking across formats usually reveals more than a polished media kit alone.",
          "It also helps to notice what the creator is best at. Some are superb explainers; others are funny, visual, candid or deeply practical. A brief that asks everyone to do the same thing wastes that range.",
        ],
      },
      {
        heading: "Make working style part of the shortlist",
        paragraphs: [
          "Deadlines, feedback, production resources and comfort on camera are not admin details. They decide whether the idea arrives intact.",
        ],
        bullets: [
          "Can they produce the format the idea needs without stretching beyond their usual craft?",
          "Do they have a clear process for revisions and approvals?",
          "Is there any conflict with their existing partnerships or categories?",
          "Will their audience be served by this product, or simply exposed to it?",
        ],
      },
      {
        heading: "Check safety before the conversation gets detailed",
        paragraphs: [
          "Brand safety should be a considered fit check rather than a blunt exclusion list. Review who the creator engages with, how they talk about commercial work, and whether the values on display align with the brand's own boundaries.",
          "Document what was reviewed and why, so the decision can be explained later and revisited if the brief changes.",
        ],
      },
    ],
    relatedSlugs: ["briefs-that-leave-room", "measurement-after-the-scroll"],
  },
  {
    slug: "measurement-after-the-scroll",
    title: "Measurement that still makes sense after the scroll",
    category: "Measurement",
    status: "published",
    summary:
      "Views are easy to count and easy to misread. A practical way to agree what success means before the first post goes live.",
    keyPoints: [
      "Name the question before choosing the metric.",
      "State the period, scope and source beside every reported number.",
      "Use early signals to improve the next wave, not to rewrite the goal.",
    ],
    cover: {
      slot: "insight-cover · 16:9",
      label: "Article cover slot — Measurement that still makes sense after the scroll",
      ratio: "landscape",
      art: "landscape",
    },
    sections: [
      {
        heading: "Agree the question first",
        paragraphs: [
          "A campaign can be judged on awareness, consideration, response or sales, but not on all of them at once without losing the thread. Before launch, decide which question matters most for this brief and what a useful answer would look like.",
          "That conversation is more valuable than a target picked in isolation. It forces the objective, creative idea and measurement plan to point in the same direction.",
        ],
      },
      {
        heading: "Pick a small set of measures",
        paragraphs: [
          "We would keep the core set small enough for people to remember and explain:",
        ],
        bullets: [
          "Attention signals such as average watch time and saves, read in the context of the format.",
          "Response signals such as comments, shares and replies that show how people reacted.",
          "Action signals such as clicks or codes, with the limits of attribution stated plainly.",
          "Content health, including how many assets were cleared and how quickly concepts moved through review.",
        ],
      },
      {
        heading: "Write the caveat next to the number",
        paragraphs: [
          "A platform's view count, a third-party dashboard and a creator's own screenshot rarely agree. That does not make one dishonest; they are measuring different things. Reporting should always say where a number came from and over what period.",
          "Likewise, a boost or a strong first day is a signal, not a verdict. Describe what happened without turning a short window into a permanent claim.",
        ],
      },
      {
        heading: "Use learning to shape the next wave",
        paragraphs: [
          "Early performance is most useful when it changes something concrete: a clearer opening, a different creator role, a follow-up session that answers a recurring comment, or a format that deserves another episode.",
          "Keep a short record of what was tested, what was observed and what will change next. Over several waves, that record becomes more useful than any single campaign report.",
        ],
      },
    ],
    relatedSlugs: ["briefs-that-leave-room", "creator-fit-beyond-reach"],
  },
  {
    // Unpublished gate example. It must never appear in the index, filters or
    // generated detail routes; it exists so the draft-404 rule is verified.
    slug: "unpublished-article-example",
    title: "Unpublished draft (not for review)",
    category: "Draft-only category",
    status: "draft",
    summary:
      "Reserved article used to confirm that non-published writing never renders in the index or on a detail route.",
    keyPoints: ["Hidden from the index", "Excluded from category filters"],
    cover: {
      slot: "insight-cover · 16:9",
      label: "Unpublished draft cover slot",
      ratio: "landscape",
      art: "landscape",
    },
    sections: [
      {
        heading: "Gate check only",
        paragraphs: [
          "This entry must not appear in listings, category filters or generated detail routes.",
        ],
      },
    ],
    relatedSlugs: [],
  },
];

/**
 * An article is publishable only when it is published and carries a summary
 * plus at least one structured section. Bylines and dates are optional and
 * stay hidden until real values are supplied.
 */
export function isPublishableArticle(article: Article): boolean {
  return (
    article.status === "published" &&
    article.summary.trim().length > 0 &&
    article.sections.length > 0 &&
    article.sections.every(
      (section) =>
        section.heading.trim().length > 0 &&
        section.paragraphs.length > 0 &&
        section.paragraphs.every(
          (paragraph) => paragraph.trim().length > 0,
        ),
    )
  );
}

export const publishedArticles: Article[] = articles.filter(
  isPublishableArticle,
);

/** Categories appear only for visible articles; drafts never create filters. */
export const insightCategories: string[] = Array.from(
  new Set(publishedArticles.map((article) => article.category)),
);

export function getPublishedArticle(slug: string): Article | undefined {
  return publishedArticles.find((article) => article.slug === slug);
}

export function getRelatedArticles(article: Article): Article[] {
  const seen = new Set<string>([article.slug]);
  const related: Article[] = [];

  for (const slug of article.relatedSlugs ?? []) {
    if (seen.has(slug)) {
      continue;
    }

    const match = getPublishedArticle(slug);

    if (match) {
      seen.add(slug);
      related.push(match);
    }
  }

  return related;
}
