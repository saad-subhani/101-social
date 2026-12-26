import type { Platform, PlatformSlug } from "@/types/content";

/**
 * Phase 4 draft platform content.
 * Platform names are plain text for descriptive purposes only. No platform
 * logo, partnership, certification, endorsement, user statistic or benchmark
 * is implied. Everything here is original draft copy pending owner approval.
 */

export const platforms: Platform[] = [
  {
    slug: "instagram",
    name: "Instagram",
    eyebrow: "Platform focus · Visual storytelling",
    summary:
      "A visual channel where craft, personality and consistency matter — and where creator content can move from discovery to consideration.",
    description:
      "Instagram rewards content that feels considered and human. We work with creators who understand their community on the platform, shaping Reels, Stories and feed ideas around the way people actually save, share and return to posts.",
    status: "draft",
    heroMedia: {
      slot: "service-instagram · 4:5",
      label: "Instagram content visual slot",
      ratio: "portrait",
      art: "portrait",
    },
    disclaimer:
      "101 Social is not affiliated with, certified by or endorsed by Instagram or Meta. Platform names are used for descriptive purposes only.",
    formatsTitle: "Ways creators can show up on Instagram.",
    formats: [
      {
        title: "Reels",
        description:
          "Short vertical video built around a clear hook, a reason to keep watching and a natural role for the product or idea.",
      },
      {
        title: "Stories",
        description:
          "Conversational updates that work well for behind-the-scenes context, polls, questions and quick calls to action.",
      },
      {
        title: "Feed posts & carousels",
        description:
          "Considered stills or swipeable narratives that reward a closer look and can carry more detail than a single frame.",
      },
      {
        title: "Collaborative formats",
        description:
          "Joint posts or live conversations that bring two communities together around a shared moment, when the pairing is genuinely relevant.",
      },
    ],
    selectionConsiderations: [
      "Whether the creator's visual craft suits the brand without making the brand feel borrowed.",
      "How the community actually engages — saves, shares and comments, not just a headline follower total.",
      "Whether the creator's tone can carry a product or idea naturally across Reels, Stories or feed.",
      "Audience fit against the brief, including location, interests and buying context.",
      "Brand-safety signals and any relevant exclusivity or category conflicts.",
    ],
    relatedServiceSlugs: [
      "influencer-campaigns",
      "content-production",
      "paid-social",
    ],
    faqs: [
      {
        question: "Has 101 Social worked with Instagram or Meta?",
        answer:
          "No partnership, certification or endorsement by Instagram or Meta is implied. This page is a draft description of how we would consider the channel as part of a proposed service.",
      },
      {
        question: "Do you only run Reels campaigns?",
        answer:
          "No. The format mix should follow the idea and the objective. Reels, Stories, feed posts and collaborative formats each do a different job.",
      },
      {
        question: "Can Instagram content be amplified with paid media?",
        answer:
          "Yes, when usage rights and the approved paid-media offer allow. The usage terms are checked before any content is boosted.",
      },
      {
        question: "How do you choose between Instagram and other channels?",
        answer:
          "The channel mix starts from where the audience spends time and what the idea needs, not from a preset platform list.",
      },
    ],
  },
  {
    slug: "tiktok",
    name: "TikTok",
    eyebrow: "Platform focus · Short-form entertainment",
    summary:
      "A fast-moving entertainment channel where native storytelling and creator-led experimentation matter more than polish alone.",
    description:
      "TikTok content earns attention quickly — and can lose it just as fast. We look for creators who understand the rhythm of the platform and can make a brand or product part of a story people choose to watch.",
    status: "draft",
    heroMedia: {
      slot: "service-tiktok · 4:5",
      label: "TikTok content visual slot",
      ratio: "portrait",
      art: "reel",
    },
    disclaimer:
      "101 Social is not affiliated with, certified by or endorsed by TikTok. Platform names are used for descriptive purposes only.",
    formatsTitle: "Ways creators can show up on TikTok.",
    formats: [
      {
        title: "Short-form native video",
        description:
          "Creator-led videos built around a clear idea, a natural hook and pacing that belongs on the platform.",
      },
      {
        title: "Series & recurring formats",
        description:
          "Repeatable content ideas that build familiarity over several posts instead of starting from zero each time.",
      },
      {
        title: "Creator collaborations",
        description:
          "Pairings or joint videos between creators whose communities overlap in a way that feels worth watching.",
      },
      {
        title: "Search-aware explainers",
        description:
          "Practical, clearly framed content that answers questions people are already asking about a product or category.",
      },
    ],
    selectionConsiderations: [
      "Whether the creator's ideas feel native to the platform rather than transplanted from another channel.",
      "How quickly and consistently the creator's content earns attention and conversation.",
      "Whether the creator can explain or demonstrate the product in a way that feels honest.",
      "Audience fit and relevance for the brief, beyond a single viral post.",
      "Brand-safety context, comment management expectations and category suitability.",
    ],
    relatedServiceSlugs: [
      "creator-sourcing",
      "content-production",
      "measurement",
    ],
    faqs: [
      {
        question: "Is 101 Social partnered with TikTok?",
        answer:
          "No partnership, certification or endorsement by TikTok is implied. This page describes draft considerations for the channel as part of a proposed service.",
      },
      {
        question: "Do you promise viral content?",
        answer:
          "No. Virality cannot be guaranteed. We focus on a strong creative idea, the right creator fit and a testing plan that learns from what happens.",
      },
      {
        question: "Can we reuse TikTok content elsewhere?",
        answer:
          "Only where the creator agreement and platform terms allow. Usage rights and format adaptations are agreed in writing before production.",
      },
      {
        question: "How many videos do we need to test?",
        answer:
          "The right volume depends on the idea, budget and learning goals. We recommend a testing plan in the proposal rather than a fixed number.",
      },
    ],
  },
  {
    slug: "youtube",
    name: "YouTube",
    eyebrow: "Platform focus · Depth and discovery",
    summary:
      "A long-form and short-form channel where trust, depth and searchable usefulness can give creator partnerships a longer life.",
    description:
      "YouTube gives creators room to explain, demonstrate and build trust over time. We help brands choose between short-form reach and longer-form storytelling, then shape an integration that fits the creator's existing format rather than interrupting it.",
    status: "draft",
    heroMedia: {
      slot: "service-youtube · 4:5",
      label: "YouTube content visual slot",
      ratio: "portrait",
      art: "landscape",
    },
    disclaimer:
      "101 Social is not affiliated with, certified by or endorsed by YouTube or Google. Platform names are used for descriptive purposes only.",
    formatsTitle: "Ways creators can show up on YouTube.",
    formats: [
      {
        title: "Long-form integrations",
        description:
          "A dedicated segment or feature inside a creator's existing format, with room to explain the product and its context.",
      },
      {
        title: "Shorts",
        description:
          "Short vertical videos for discovery, built with the same clarity and craft as longer-form work.",
      },
      {
        title: "Reviews & tutorials",
        description:
          "Hands-on demonstrations or practical guides where the creator's assessment is the reason people watch.",
      },
      {
        title: "Series & recurring features",
        description:
          "Recurring segments that let a partnership build familiarity over more than one upload.",
      },
    ],
    selectionConsiderations: [
      "Whether the creator's format leaves room for an honest, well-integrated brand story.",
      "The depth of trust between the creator and their audience, not just average views.",
      "Whether long-form, Shorts or both suit the objective and the creative idea.",
      "Production values and the practical requirements of filming an integration well.",
      "Audience fit, brand-safety context and any category or exclusivity conflicts.",
    ],
    relatedServiceSlugs: [
      "influencer-campaigns",
      "content-production",
      "ambassadors-affiliates",
    ],
    faqs: [
      {
        question: "Is 101 Social partnered with YouTube or Google?",
        answer:
          "No partnership, certification or endorsement by YouTube or Google is implied. This page is a draft description of how we would consider the channel as part of a proposed service.",
      },
      {
        question: "Are long-form videos worth it compared with Shorts?",
        answer:
          "They do different jobs. Long-form can build depth and trust, while Shorts can support discovery. The right mix depends on the objective and the creator's strengths.",
      },
      {
        question: "Can a video be edited into other formats?",
        answer:
          "Potentially, if usage rights allow. We plan derivative formats and paid usage as part of the creator agreement rather than assuming they are included.",
      },
      {
        question: "How are YouTube campaigns measured?",
        answer:
          "Measures depend on the goal — views, watch behaviour, clicks, conversions or brand lift where available. Definitions and data sources are agreed before launch.",
      },
    ],
  },
];

export function getPlatform(slug: PlatformSlug): Platform {
  const platform = platforms.find((item) => item.slug === slug);

  if (!platform) {
    throw new Error(`Unknown platform slug: ${slug}`);
  }

  return platform;
}
