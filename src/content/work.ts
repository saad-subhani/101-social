import type { CaseStudy } from "@/types/content";

/**
 * Phase 5 draft Work archive and illustrative concept content.
 * Everything here is original 101 Social draft copy pending owner approval.
 *
 * These three concepts are capability examples only: they deliberately omit
 * client names, results, quotes and metrics. No verified case studies exist.
 * Entries with status "published" are visible in this noindex review preview;
 * every route that renders them stays noindex, nofollow until launch approval.
 */

export const workPage = {
  previewLabel: "Phase 5 · Work archive review",
  previewText:
    "Draft work archive for owner review. The three entries are labelled illustrative concepts — not client campaigns — with no names, results or metrics, and every media slot remains pending approval.",
  eyebrow: "Selected work",
  title: "Work",
  summary:
    "A clear look at how we would shape creator-led ideas, with every example labelled for exactly what it is.",
  description:
    "The concepts below show how we would frame an objective, a creator mix and a content idea. They are capability examples rather than client campaigns: no client name, result, metric or quote is attached, and approved cases will be added only once evidence and permissions exist.",
  heroNote:
    "Draft preview — pending owner approval. Entries are marked “Illustrative concept” and never presented as client work.",
  panelLabel: "Archive preview",
  panelTitle: "Illustrative concepts",
  panelText:
    "Three capability examples span creator-led content, a multi-creator launch and an always-on ambassador series.",
  panelNote:
    "No client names, results, metrics or quotes appear anywhere in this archive.",
  allEyebrow: "Archive",
  allTitle: "Three concepts, clearly labelled.",
  filteredEyebrow: "Filtered archive",
  allLead:
    "Filter by category to see the planned shape of the archive, or read down the full list of draft concepts.",
  filteredLead:
    "Showing the draft concept in this category. Choose All to return to the full archive.",
  filterLabel: "Filter work by category",
  illustrativeNote:
    "Capability examples only — not client cases. Verified case studies will replace or sit alongside these concepts only when the client, results and media are approved, with scope, period and evidence recorded for every reported metric.",
  empty: {
    title: "No work is cleared to show yet.",
    text: "No illustrative concepts or verified case studies are ready for review in this archive. Rather than invent a client, a result or a quote, this page stays open and honest until there is something real to show.",
    note: "If no cases are approved at launch, this meaningful empty state will stay in place.",
  },
  filteredEmpty: {
    title: "Nothing in this category yet.",
    text: "That category has no visible concepts in the current archive. Choose All to see every labelled concept.",
    note: "Categories come only from visible entries, so unpublished drafts never appear as filters.",
  },
  closing: {
    eyebrow: "Start a conversation",
    title: "Have a brief you want to shape?",
    text: "Tell us what you are launching, who you want to reach and where you are starting from. We will help you find a clear place to begin.",
    primaryHref: "/contact",
    primaryLabel: "Start a campaign",
    secondaryHref: "/services",
    secondaryLabel: "Explore services",
    note: "Draft work archive for owner review. Inquiry pages remain holding pages — no forms or data collection yet.",
  },
  detail: {
    previewLabel: "Phase 5 · Case study review",
    objectiveTitle: "The objective",
    approachTitle: "How we would approach it",
    executionTitle: "How the idea could take shape",
    executionLead:
      "Proposed working steps for an illustrative concept. Nothing here is a delivered campaign or a promise of results.",
    deliverablesTitle: "What it sets out to produce",
    deliverablesLead:
      "Proposed deliverables for discussion only. Scope, rights and timing are always agreed in writing before work starts.",
    deliverablesNote:
      "Illustrative deliverables — not confirmed scope, pricing or a guaranteed outcome.",
    galleryEyebrow: "Visual direction",
    galleryTitle: "Concept gallery pending approval",
    galleryLead:
      "These frames mark where approved concept stills will sit. No photography has been downloaded or displayed yet.",
    videoEyebrow: "Motion",
    videoTitle: "Video slot pending approval",
    videoLead:
      "A video placeholder stands in for approved original footage. No player, autoplay or play controls are shown until footage and music rights are cleared.",
    relatedEyebrow: "Keep exploring",
    relatedTitle: "Related concepts",
    relatedLead:
      "Other illustrative concepts from the draft archive, each labelled as a capability example.",
    verifiedEyebrow: "Verified results",
    verifiedTitle: "Reported outcomes",
    verifiedLead:
      "Metrics appear only for approved client work, with scope, period and evidence recorded for each figure.",
    clientLabel: "Client",
    illustrativeNote:
      "Illustrative concept — not a client case. No client name, results, metrics or quote is attached.",
    closing: {
      eyebrow: "Start a conversation",
      title: "Have a brief like this in mind?",
      text: "Bring us the objective, the audience and the constraints. We will help shape a creator idea around what makes your product worth talking about.",
      primaryHref: "/contact",
      primaryLabel: "Start a campaign",
      secondaryHref: "/services",
      secondaryLabel: "Explore services",
      note: "Draft case-study template for owner review. Inquiry pages remain holding pages — no forms or data collection yet.",
    },
  },
} as const;

export const caseStudies: CaseStudy[] = [
  {
    slug: "product-storytelling",
    title: "Product storytelling",
    category: "Creator-led content",
    status: "published",
    type: "illustrative",
    summary:
      "A chorus of creators shows how one everyday product moment can feel new again in the hands of people who already use it.",
    objective:
      "Show how a familiar daily routine can feel fresh through a chorus of creator voices — without scripting the life out of the moment or pretending the product is something it is not.",
    approach:
      "Start with the small, honest moment where the product earns its place, then give each creator one shared story spine and the freedom to tell it in their own format and tone. The overlap between their posts should feel like a conversation, not a remote-control recital.",
    execution: [
      "Agree one story spine with three recognisable beats every creator can make their own.",
      "Cast a deliberate mix of creators whose existing routines already include the product.",
      "Let each creator translate the beats into a native format, from a quick tutorial to a short day-in-the-life edit.",
      "Coordinate a shared publishing window so the individual stories echo rather than compete.",
    ],
    deliverables: [
      "A one-page story guide creators can keep on set",
      "One native short-form video per participating creator",
      "A cut-down edit for paid amplification once usage rights are confirmed",
    ],
    heroMedia: {
      slot: "work-feature-01 · 3:2",
      label: "Product storytelling concept visual",
      ratio: "wide",
      art: "landscape",
    },
    galleryMedia: [
      {
        slot: "work-detail-gallery · 3:2",
        label: "Product storytelling gallery slot — first frame",
        ratio: "wide",
        art: "landscape",
      },
      {
        slot: "work-detail-gallery · 4:5",
        label: "Product storytelling gallery slot — second frame",
        ratio: "portrait",
        art: "portrait",
      },
    ],
    videoMedia: {
      slot: "work-detail-video · 16:9",
      label: "Product storytelling video slot",
      ratio: "landscape",
      art: "reel",
    },
    relatedSlugs: ["launch-moments", "always-on-series"],
  },
  {
    slug: "launch-moments",
    title: "Coordinated launch moments",
    category: "Multi-creator campaign",
    status: "published",
    type: "illustrative",
    summary:
      "A coordinated wave of first-look content turns one announcement into a moment communities want to pass along.",
    objective:
      "Turn a single announcement into a wave of first-look content built for community sharing, so the launch feels discovered in several places at once instead of announced once to everyone.",
    approach:
      "Build the launch as a sequence rather than a single post. A small anchor group opens the story, a wider circle adds context and use, and every creator gets a clear reason to post at their point in the wave.",
    execution: [
      "Map the announcement into three time-stamped moments: first look, first reaction and first real-world use.",
      "Choose an anchor creator for the opening moment and a wider group to carry each following beat.",
      "Share a core asset pack and simple talking points while leaving the framing in each creator's voice.",
      "Track which questions recur in comments so the next wave can answer them directly.",
    ],
    deliverables: [
      "A launch sequence map with creator roles and timing",
      "First-look and follow-up posts from each participating creator",
      "A simple comment-theme recap to inform the following week",
    ],
    heroMedia: {
      slot: "work-feature-02 · 4:5",
      label: "Launch moments concept visual",
      ratio: "portrait",
      art: "portrait",
    },
    galleryMedia: [
      {
        slot: "work-detail-gallery · 3:2",
        label: "Launch moments gallery slot — first frame",
        ratio: "wide",
        art: "landscape",
      },
      {
        slot: "work-detail-gallery · 4:5",
        label: "Launch moments gallery slot — second frame",
        ratio: "portrait",
        art: "portrait",
      },
    ],
    videoMedia: {
      slot: "work-detail-video · 16:9",
      label: "Launch moments video slot",
      ratio: "landscape",
      art: "reel",
    },
    relatedSlugs: ["product-storytelling", "always-on-series"],
  },
  {
    slug: "always-on-series",
    title: "Always-on creator series",
    category: "Ambassador program",
    status: "published",
    type: "illustrative",
    summary:
      "A small, steady group of creators builds a seasonal story one episode at a time instead of one expensive spike.",
    objective:
      "Sustain a seasonal story with a small group of creators and a steady content rhythm, so familiarity can build across weeks instead of disappearing after launch day.",
    approach:
      "Treat the ambassador group as a writers' room with a shared calendar. Each creator owns a recurring angle, the group swaps context between episodes, and the rhythm is light enough to survive a busy month.",
    execution: [
      "Define two or three recurring formats that can be produced well without a heavy shoot each time.",
      "Recruit a small group with complementary angles rather than overlapping audiences.",
      "Run a shared monthly beat sheet with one optional group moment per month.",
      "Review which formats earned saves, replies and repeat questions before setting the next month.",
    ],
    deliverables: [
      "A seasonal episode calendar with recurring creator formats",
      "One anchor video per creator per month",
      "A monthly learning note summarising what to keep or change",
    ],
    heroMedia: {
      slot: "work-feature-03 · 3:2",
      label: "Always-on series concept visual",
      ratio: "wide",
      art: "landscape",
    },
    galleryMedia: [
      {
        slot: "work-detail-gallery · 3:2",
        label: "Always-on series gallery slot — first frame",
        ratio: "wide",
        art: "landscape",
      },
      {
        slot: "work-detail-gallery · 4:5",
        label: "Always-on series gallery slot — second frame",
        ratio: "portrait",
        art: "portrait",
      },
    ],
    videoMedia: {
      slot: "work-detail-video · 16:9",
      label: "Always-on series video slot",
      ratio: "landscape",
      art: "reel",
    },
    relatedSlugs: ["product-storytelling", "launch-moments"],
  },
  {
    // Unpublished gate example. It must never appear in the archive, filters or
    // generated detail routes; it exists so the draft-404 rule is verified.
    slug: "unpublished-preview-example",
    title: "Unpublished draft (not for review)",
    category: "Draft-only category",
    status: "draft",
    type: "illustrative",
    summary:
      "Reserved entry used to confirm that non-published work never renders in the archive or on a detail route.",
    objective:
      "Gate check only. This entry must not appear in listings, categories or generated detail routes.",
    approach:
      "It stays in the typed content file with status “draft” so the eligibility filter and real 404 behaviour can be tested directly.",
    execution: [
      "Excluded from the archive listing",
      "Excluded from category filters",
      "Not generated by generateStaticParams",
    ],
    deliverables: [],
    heroMedia: {
      slot: "work-feature-04 · 3:2",
      label: "Unpublished draft concept visual",
      ratio: "wide",
      art: "landscape",
    },
    galleryMedia: [],
    relatedSlugs: [],
  },
];

/**
 * A work entry is publishable only when it is published and passes the proof
 * rules: verified cases need a client plus evidence-referenced metrics, while
 * illustrative concepts must omit both.
 */
export function isPublishableCaseStudy(caseStudy: CaseStudy): boolean {
  if (caseStudy.status !== "published") {
    return false;
  }

  if (caseStudy.type === "verified") {
    return (
      caseStudy.client.trim().length > 0 &&
      caseStudy.metrics.length > 0 &&
      caseStudy.metrics.every((metric) =>
        [
          metric.label,
          metric.value,
          metric.scope,
          metric.period,
          metric.evidenceRef,
        ].every((field) => field.trim().length > 0),
      )
    );
  }

  return caseStudy.client === undefined && caseStudy.metrics === undefined;
}

export const publishedCaseStudies: CaseStudy[] = caseStudies.filter(
  isPublishableCaseStudy,
);

/** Categories appear only for visible entries; drafts never create filters. */
export const workCategories: string[] = Array.from(
  new Set(publishedCaseStudies.map((caseStudy) => caseStudy.category)),
);

export function getPublishedCaseStudy(slug: string): CaseStudy | undefined {
  return publishedCaseStudies.find((caseStudy) => caseStudy.slug === slug);
}

export function getRelatedCaseStudies(caseStudy: CaseStudy): CaseStudy[] {
  const seen = new Set<string>([caseStudy.slug]);
  const related: CaseStudy[] = [];

  for (const slug of caseStudy.relatedSlugs ?? []) {
    if (seen.has(slug)) {
      continue;
    }

    const match = getPublishedCaseStudy(slug);

    if (match) {
      seen.add(slug);
      related.push(match);
    }
  }

  return related;
}
