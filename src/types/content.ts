export type ContentStatus = "draft" | "published";

export type MediaItem = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  poster?: string;
  focalPoint?: `${number}% ${number}%`;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ProcessStep = {
  title: string;
  description: string;
};

export type MediaRatio = "portrait" | "landscape" | "wide" | "square";

export type MediaArt = "portrait" | "landscape" | "reel" | "square";

/** Manifest-backed placeholder used while an image slot is pending approval. */
export type MediaPlaceholder = {
  slot: string;
  label: string;
  ratio: MediaRatio;
  art: MediaArt;
};

export type ServiceGroup = "campaigns" | "creative" | "strategy";

export type ServiceSlug =
  | "influencer-campaigns"
  | "creator-sourcing"
  | "content-production"
  | "paid-social"
  | "ambassadors-affiliates"
  | "events-activations"
  | "process"
  | "measurement";

export type PlatformSlug = "instagram" | "tiktok" | "youtube";

export type Service = {
  slug: ServiceSlug;
  title: string;
  navigationLabel: string;
  group: ServiceGroup;
  summary: string;
  description: string;
  status: ContentStatus;
  heroMedia: MediaPlaceholder;
  outcomesTitle?: string;
  inclusionsTitle?: string;
  inclusionsLead?: string;
  processTitle?: string;
  faqsTitle?: string;
  outcomes: string[];
  inclusions: string[];
  process: ProcessStep[];
  faqs: FaqItem[];
  relatedWorkSlugs: string[];
};

export type PlatformCapability = {
  title: string;
  description: string;
};

export type Platform = {
  slug: PlatformSlug;
  name: string;
  eyebrow: string;
  summary: string;
  description: string;
  status: ContentStatus;
  heroMedia: MediaPlaceholder;
  disclaimer: string;
  formatsTitle: string;
  formats: PlatformCapability[];
  selectionConsiderations: string[];
  relatedServiceSlugs: ServiceSlug[];
  faqs: FaqItem[];
};

/**
 * Reported results always require scope, period and evidence.
 * Illustrative concepts cannot carry metrics or a client name.
 */
export type Metric = {
  label: string;
  value: string;
  scope: string;
  period: string;
  evidenceRef: string;
};

type CaseStudyBase = {
  slug: string;
  title: string;
  category: string;
  status: ContentStatus;
  summary: string;
  objective: string;
  approach: string;
  execution: string[];
  deliverables: string[];
  heroMedia: MediaPlaceholder;
  galleryMedia: MediaPlaceholder[];
  videoMedia?: MediaPlaceholder;
  relatedSlugs?: string[];
};

export type VerifiedCaseStudy = CaseStudyBase & {
  type: "verified";
  client: string;
  metrics: Metric[];
};

export type IllustrativeCaseStudy = CaseStudyBase & {
  type: "illustrative";
  client?: never;
  metrics?: never;
};

export type CaseStudy = VerifiedCaseStudy | IllustrativeCaseStudy;

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Article = {
  slug: string;
  title: string;
  summary: string;
  status: ContentStatus;
  category: string;
  publishedAt?: string;
  author?: string;
  keyPoints: string[];
  sections: ArticleSection[];
  cover: MediaPlaceholder;
  relatedSlugs?: string[];
};

export type NewsUpdate = {
  slug: string;
  title: string;
  summary: string;
  status: ContentStatus;
  publishedAt?: string;
  body: string;
};

export type Testimonial = {
  quote: string;
  attribution: string;
  role?: string;
  organization?: string;
  approvalRef: string;
  avatar?: MediaItem;
  status: ContentStatus;
};

export type Partner = {
  name: string;
  relationship: string;
  approvalRef: string;
  logo?: MediaItem;
  status: ContentStatus;
};

export type Award = {
  title: string;
  issuer: string;
  year: string;
  approvalRef: string;
  status: ContentStatus;
};

export type TeamMember = {
  name: string;
  role: string;
  bio?: string;
  image?: MediaItem;
  status?: ContentStatus;
};
