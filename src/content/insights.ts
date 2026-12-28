import type { Article } from "@/types/content";

/**
 * Original 101 Social insights for creators and brand partners.
 *
 * Byline and publication-date fields stay unset until real details are
 * available. Article content is written for 101 Social and is not third-party
 * coverage.
 */

export const insightsPage = {
  previewLabel: "London · Creators + brands",
  previewText:
    "Practical notes for getting started online, developing your voice and making brand collaborations work well for everyone involved.",
  eyebrow: "Insights",
  title: "Insights",
  summary:
    "Practical notes on getting started as a creator and building thoughtful brand partnerships in London and across the UK.",
  description:
    "Guidance for creators finding their voice and brands looking for the people who fit their story.",
  heroNote:
    "For new creators, established voices and the businesses ready to work with them.",
  panelLabel: "Reading list",
  panelTitle: "For creators and brands",
  panelText:
    "A short reading list for growing your voice and building good-fit partnerships.",
  panelNote: "Based in London, useful across the UK.",
  allEyebrow: "Guides for the creator journey",
  allTitle: "From your first post to your next partnership.",
  filteredEyebrow: "Filtered insights",
  allLead:
    "Clear, practical ideas for growing your confidence, community and brand relationships.",
  filteredLead:
    "Showing articles in this category. Choose All to see the complete reading list.",
  filterLabel: "Filter insights by category",
  metaNote: "101 Social · London, UK",
  newsEyebrow: "News and updates",
  newsTitle: "From the 101 Social community.",
  newsText:
    "We share community updates and partnership news here as it happens. For collaboration ideas or creator questions, get in touch.",
  newsCtaLabel: "Get in touch",
  empty: {
    title: "More creator insights are on the way.",
    text: "We are putting together practical guides for new creators and for brands looking to collaborate. Browse topics again soon or start a conversation with us.",
    note: "Based in London and welcoming creators from across the UK.",
  },
  filteredEmpty: {
    title: "Nothing in this category yet.",
    text: "There are no articles in this topic yet. Choose All to explore the full reading list.",
    note: "New topics will appear as the creator community grows.",
  },
  detail: {
    previewLabel: "Creator + brand insights",
    previewText:
      "Practical ideas for everyday creators and brand teams exploring thoughtful collaborations in London and across the UK.",
    inShortTitle: "In short",
    sectionsLabel: "Article sections",
    draftNote:
      "Made for new and established creators, and the brands who want to work with them.",
    relatedEyebrow: "Keep reading",
    relatedTitle: "More creator and brand ideas",
    relatedLead:
      "Read more practical notes on getting started, finding good-fit partners and learning as you grow.",
    backLabel: "All insights",
    backHref: "/insights",
    closing: {
      eyebrow: "Start a conversation",
      title: "Have a creator or brand idea?",
      text: "Tell us who you hope to reach, what kind of content you want to create and where you want to begin. We will help you find a clear first step.",
      primaryHref: "/contact",
      primaryLabel: "Find creators",
      secondaryHref: "/creators",
      secondaryLabel: "Join as a creator",
      note: "Based in London, open to creators across the UK.",
    },
  },
  closing: {
    eyebrow: "Start a conversation",
    title: "Have a creator or brand idea?",
    text: "Tell us who you hope to reach, what kind of content you want to create and where you want to begin. We will help you find a clear first step.",
    primaryHref: "/contact",
    primaryLabel: "Find creators",
    secondaryHref: "/creators",
    secondaryLabel: "Join as a creator",
    note: "Based in London, open to creators across the UK.",
  },
} as const;

export const articles: Article[] = [
  {
    slug: "briefs-that-leave-room",
    title: "Starting as a creator: your first posts can be simple",
    category: "Getting started",
    status: "published",
    summary:
      "You do not need a perfect niche or expensive gear to start creating. Here are a few ways to begin, learn what feels natural and grow a community at your own pace.",
    keyPoints: [
      "Start with interests you would enjoy talking about anyway.",
      "Make simple, repeatable posts with the tools you already have.",
      "Learn from the people who respond, not only your follower count.",
    ],
    cover: {
      slot: "insight-cover · 16:9",
      label: "Article cover slot — Starting as a creator",
      ratio: "landscape",
      art: "landscape",
    },
    sections: [
      {
        heading: "Start with what you enjoy",
        paragraphs: [
          "You do not have to name a perfect niche before you share something online. Start with a few things you already enjoy discussing, making or learning about. That gives you a natural place to begin.",
          "A clear theme can emerge as you post. Cooking, books, beauty, football, local places or everyday routines can all become a starting point when you bring a point of view people can recognise as yours.",
        ],
      },
      {
        heading: "Give your first post one job",
        paragraphs: [
          "It is easy to freeze when the first post feels like a big announcement. Keep it manageable: answer one question, show a small process or share one thing you wish you had known sooner.",
        ],
        bullets: [
          "Choose one idea you can explain in a few sentences.",
          "Use your phone and a quiet, comfortable place to record.",
          "Keep editing simple enough that you can repeat the process.",
          "Make it clear what someone will learn, feel or see.",
        ],
      },
      {
        heading: "Find a rhythm you can keep",
        paragraphs: [
          "Consistency helps people know what they can come back for, but it should fit around your life. A small routine you can manage is more useful than a demanding schedule you quickly abandon.",
          "Keep a short list of ideas, try a format more than once and notice which parts you enjoy making. You can adjust the pace as you learn what works for you and the people watching.",
        ],
      },
      {
        heading: "Let your community teach you",
        paragraphs: [
          "Notice the questions people ask, the details they save and the conversations they start. Those responses can help you shape your next post and understand who finds your content useful.",
          "Growth takes time and no particular result is guaranteed. Keep learning, protect the parts of creating that feel true to you and let your voice develop through practice.",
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
