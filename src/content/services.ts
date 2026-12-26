import type {
  FaqItem,
  MediaPlaceholder,
  Service,
  ServiceGroup,
  ServiceSlug,
} from "@/types/content";

/**
 * Phase 4 draft service content.
 * Everything here is original 101 Social draft copy pending owner approval.
 * Offerings, scope, outcomes and engagement models are proposals only: no
 * pricing, timelines, client names, metrics or guarantees are claimed.
 */

export type ServiceGroupMeta = {
  id: ServiceGroup;
  title: string;
  description: string;
};

export const serviceGroupOrder: ServiceGroup[] = [
  "campaigns",
  "creative",
  "strategy",
];

export const serviceGroups: Record<ServiceGroup, ServiceGroupMeta> = {
  campaigns: {
    id: "campaigns",
    title: "Campaigns",
    description:
      "Campaign ideas, creator partnerships and longer-term programs built around the brief.",
  },
  creative: {
    id: "creative",
    title: "Creative",
    description:
      "Content, live moments and paid amplification shaped for the channel they live on.",
  },
  strategy: {
    id: "strategy",
    title: "Strategy",
    description:
      "The process and measurement thinking that keeps the work visible, honest and on track.",
  },
};

export const services: Service[] = [
  {
    slug: "influencer-campaigns",
    title: "Influencer campaigns",
    navigationLabel: "Influencer campaigns",
    group: "campaigns",
    summary:
      "End-to-end creator campaigns planned around a clear objective, the right mix of voices and content built for each channel.",
    description:
      "From the first brief through creator selection, creative development, approvals and wrap-up, 101 Social coordinates the moving parts so the idea stays intact. The aim is a campaign that feels native to the feed it lives in and accountable to the goal it was made for.",
    status: "draft",
    heroMedia: {
      slot: "service-influencer-campaigns · 4:5",
      label: "Campaign planning visual slot",
      ratio: "portrait",
      art: "portrait",
    },
    outcomes: [
      "A campaign idea that connects the brand objective to the way people actually watch and share.",
      "A creator mix chosen for audience fit, craft and brand safety — not follower count alone.",
      "A clear delivery plan with approvals, disclosure and measurement agreed before launch.",
    ],
    inclusions: [
      "Campaign strategy, creative platform and a channel-specific content plan.",
      "Creator research, shortlisting, outreach and fee negotiation.",
      "Briefing, creative review and approval coordination from concept to delivery.",
      "Delivery scheduling, disclosure checks and usage-rights tracking.",
      "Post-campaign reporting with sources, scope and limitations noted.",
    ],
    process: [
      {
        title: "Align on the objective",
        description:
          "We agree the audience, single-minded goal, budget shape and success measures before any outreach begins.",
      },
      {
        title: "Build the idea and mix",
        description:
          "We shape the creative territory and match it to a shortlist of creators whose voices suit the idea.",
      },
      {
        title: "Produce and activate",
        description:
          "Creators develop their content, we manage feedback and approvals, and the campaign goes live to an agreed schedule.",
      },
      {
        title: "Review and learn",
        description:
          "We bring the results together, separate signal from noise and agree what to carry into the next move.",
      },
    ],
    faqs: [
      {
        question: "How many creators should a campaign involve?",
        answer:
          "There is no fixed number. The right mix depends on the objective, audience, budget and creative idea, so we recommend a mix in the proposal rather than starting from a preset count.",
      },
      {
        question: "Do you handle contracts and usage rights?",
        answer:
          "We coordinate creator agreements, deliverables and usage terms as part of the proposed scope. Final contracting, exclusivity and paid-media rights are confirmed in writing before work starts.",
      },
      {
        question: "How do you keep disclosure clear?",
        answer:
          "Every collaboration needs to be clearly labelled in line with the rules of the platforms and markets involved. Disclosure wording and review are built into our approval steps.",
      },
      {
        question: "Can a campaign run across more than one platform?",
        answer:
          "Yes. The creator mix and content plan can span different channels, with each asset shaped for the platform it is made for.",
      },
    ],
    relatedWorkSlugs: [],
  },
  {
    slug: "creator-sourcing",
    title: "Creator & celebrity partnerships",
    navigationLabel: "Creator & celebrity partnerships",
    group: "campaigns",
    summary:
      "Research-led creator and talent matching, from a first longlist to a negotiated shortlist built around fit, craft and brand safety.",
    description:
      "A familiar face is not enough on its own. We look for creators and talent whose audience, working style and values line up with the brief, then manage the conversation from first approach through to confirmation.",
    status: "draft",
    heroMedia: {
      slot: "service-creator-sourcing · 4:5",
      label: "Creator selection visual slot",
      ratio: "portrait",
      art: "portrait",
    },
    outcomes: [
      "A clear view of the creator and talent landscape that matters for your brief.",
      "A shortlist chosen on evidence of fit, craft and audience context, not reach alone.",
      "Confident negotiations that put deliverables, rights and expectations in writing early.",
    ],
    inclusions: [
      "Search criteria and tier framework agreed with your team.",
      "Market scan, longlist research and audience, content and risk checks.",
      "Shortlist presentation with a documented rationale for each recommendation.",
      "Outreach, fee negotiation and partnership terms coordination.",
      "Handover notes for onboarding or campaign delivery.",
    ],
    process: [
      {
        title: "Agree the fit criteria",
        description:
          "We translate the brief into practical criteria covering audience, tone, craft, geography and brand safety.",
      },
      {
        title: "Map the field",
        description:
          "We scan the relevant creator and talent landscape and build a longlist with documented reasoning.",
      },
      {
        title: "Shortlist and connect",
        description:
          "We present a focused shortlist and approach selected names on your behalf with a clear proposition.",
      },
      {
        title: "Confirm and document",
        description:
          "Fees, deliverables, rights and next steps are confirmed in writing before anything is announced.",
      },
    ],
    faqs: [
      {
        question: "Do you guarantee a particular creator or celebrity?",
        answer:
          "No. Availability and willingness always sit with the individual or their representatives. We can recommend and approach talent, but we never promise a specific name before terms are confirmed.",
      },
      {
        question: "How do you assess brand safety?",
        answer:
          "We review public content, audience signals and any supplied brand-safety requirements, then flag open questions rather than assuming a clean bill of health.",
      },
      {
        question: "Can you work from our existing list?",
        answer:
          "Yes. We can validate and prioritise a list you already have, or start from a fresh search if that is more useful.",
      },
      {
        question: "What about exclusivity or long-term rights?",
        answer:
          "Those are negotiated as part of the partnership terms. We flag where exclusivity, usage or category restrictions affect cost or availability.",
      },
    ],
    relatedWorkSlugs: [],
  },
  {
    slug: "content-production",
    title: "Content production",
    navigationLabel: "Content production",
    group: "creative",
    summary:
      "Creator-led content shaped from first idea to final delivery, with formats designed for the channel and the creator's voice.",
    description:
      "We help brands and creators move from a loose idea to content that feels native on the platform it was made for. That can mean creative direction, shot-list planning, production support and an approval process that keeps momentum without sanding off the creator's point of view.",
    status: "draft",
    heroMedia: {
      slot: "service-content-production · 4:5",
      label: "Content production visual slot",
      ratio: "portrait",
      art: "portrait",
    },
    outcomes: [
      "Creative that feels made for the channel rather than resized from somewhere else.",
      "A production process that keeps creators, brand teams and reviewers moving together.",
      "A clean set of delivered assets with usage terms and formats understood.",
    ],
    inclusions: [
      "Creative direction and format planning across agreed channels.",
      "Shot-list, script or treatment support shaped with each creator.",
      "Production guidance and coordination for shoots and creator-led capture.",
      "Review rounds, consolidated feedback and approval tracking.",
      "Final asset delivery with agreed file formats and usage notes.",
    ],
    process: [
      {
        title: "Shape the creative brief",
        description:
          "We turn the objective into a clear brief with useful references, must-haves and room for the creator's own treatment.",
      },
      {
        title: "Plan the production",
        description:
          "Formats, shot lists, locations, props and responsibilities are agreed in a practical production plan.",
      },
      {
        title: "Capture and review",
        description:
          "Content is captured or submitted by creators, then reviewed through a managed set of feedback rounds.",
      },
      {
        title: "Deliver and archive",
        description:
          "Final assets are delivered in agreed formats with usage terms and an organised handover.",
      },
    ],
    faqs: [
      {
        question: "Do we get raw files or only finished edits?",
        answer:
          "Deliverable formats are agreed in the production plan. Where editable or raw files are included, that is written into the scope and creator agreement.",
      },
      {
        question: "How many review rounds are included?",
        answer:
          "The proposal sets out a clear number of review rounds so feedback stays focused. Additional rounds can usually be scoped if needed.",
      },
      {
        question: "Who owns the content?",
        answer:
          "Ownership and usage rights are agreed in writing before production starts. The proposal spells out where the licence sits, for how long and on which channels.",
      },
      {
        question: "Can content be used in paid media?",
        answer:
          "Only when the creator agreement and usage terms allow it. We plan paid usage alongside production so there are no surprises after delivery.",
      },
    ],
    relatedWorkSlugs: [],
  },
  {
    slug: "paid-social",
    title: "Paid amplification",
    navigationLabel: "Paid amplification",
    group: "creative",
    summary:
      "Approved creator content extended through paid media, with clear access, testing and reporting expectations from the start.",
    description:
      "Strong creator content can go further when it is put in front of the right audience with intent. We plan amplification around approved assets, transparent ad-account access and a testing rhythm that makes the next decision easier.",
    status: "draft",
    heroMedia: {
      slot: "service-paid-social · 4:5",
      label: "Paid amplification visual slot",
      ratio: "portrait",
      art: "portrait",
    },
    outcomes: [
      "Approved creator content reaching audiences beyond the creator's organic following.",
      "A clear testing rhythm that separates useful signals from noise.",
      "Reporting that ties spend and performance to agreed definitions and limits.",
    ],
    inclusions: [
      "Paid amplification strategy, audience hypotheses and budget shape.",
      "Usage-rights check and coordination with the creator or talent agreement.",
      "Ad-account access setup on an authorised basis with agreed permissions.",
      "Creative testing plan, campaign build and in-flight optimization within agreed bounds.",
      "Reporting with spend, delivery, performance definitions and caveats.",
    ],
    process: [
      {
        title: "Check rights and access",
        description:
          "Before any boost, we confirm the content is cleared for paid use and that account access is authorised and documented.",
      },
      {
        title: "Set the test plan",
        description:
          "We define hypotheses, audiences, creative variants and success measures before launch.",
      },
      {
        title: "Launch and optimize",
        description:
          "Campaigns go live, learning is reviewed against the plan and adjustments are made within agreed parameters.",
      },
      {
        title: "Report and decide",
        description:
          "We summarise outcomes with clear attribution limits and agree whether to scale, adjust or stop.",
      },
    ],
    faqs: [
      {
        question: "Can you access our ad account?",
        answer:
          "Only with documented authorisation from the account owner and the permissions needed for the agreed work. We never ask for or store passwords outside the platform's approved access process.",
      },
      {
        question: "What if creator content is not cleared for ads?",
        answer:
          "Then it cannot be boosted. We check usage terms early and can plan additional paid usage rights into the creator agreement where needed.",
      },
      {
        question: "Which platforms do you run paid media on?",
        answer:
          "That depends on the approved offer and channel plan. Platform pages for Instagram, TikTok and YouTube describe formats under consideration and do not imply certification or partnership.",
      },
      {
        question: "How is attribution handled?",
        answer:
          "Attribution is rarely clean-cut. Reports state the model, window and data source, and we avoid claiming causal lift a test cannot support.",
      },
    ],
    relatedWorkSlugs: [],
  },
  {
    slug: "ambassadors-affiliates",
    title: "Ambassador & affiliate programs",
    navigationLabel: "Ambassador & affiliate programs",
    group: "campaigns",
    summary:
      "Longer-running creator relationships and partner programs designed for a steady rhythm, clear deliverables and trackable outcomes.",
    description:
      "One-off posts rarely build lasting affinity. We help brands design ongoing ambassador or affiliate programs around a small group of creators, with practical deliverables, fair terms and a light operational load.",
    status: "draft",
    heroMedia: {
      slot: "service-ambassadors-affiliates · 4:5",
      label: "Partnership program visual slot",
      ratio: "portrait",
      art: "portrait",
    },
    outcomes: [
      "A repeatable content rhythm with creators who genuinely fit the brand.",
      "Partners who understand the brand promise and are equipped to represent it well.",
      "Clearer visibility of what ongoing partnerships contribute over time.",
    ],
    inclusions: [
      "Program design across ambassador, affiliate or a hybrid model.",
      "Creator recruitment, terms and onboarding support.",
      "Deliverable calendars, creative prompts and monthly coordination.",
      "Tracking links, codes or platform tools where appropriate to the model.",
      "Regular performance reviews and recommendations for renewing the roster.",
    ],
    process: [
      {
        title: "Choose the model",
        description:
          "We decide whether an ambassador, affiliate or combined approach makes most sense for the objective and the brand's capacity.",
      },
      {
        title: "Recruit the first group",
        description:
          "We source and confirm a small founding group of creators with the right fit and incentive to stay.",
      },
      {
        title: "Establish the rhythm",
        description:
          "Deliverables, briefs, approvals and reporting are set up so the program runs smoothly month to month.",
      },
      {
        title: "Review and refine",
        description:
          "We review what is working, support or replace partners where needed and evolve the program over time.",
      },
    ],
    faqs: [
      {
        question: "What is the difference between an ambassador and an affiliate program?",
        answer:
          "Ambassadors are usually paid or incentivised to represent the brand over a defined period, with creative deliverables. Affiliates are rewarded mainly for tracked sales or actions. The right choice depends on your goal, margins and how much ongoing management you want to take on.",
      },
      {
        question: "How long should a program run?",
        answer:
          "Long enough to build familiarity and learn what works. The proposed term, renewal points and exit terms are agreed in writing before recruitment begins.",
      },
      {
        question: "How is affiliate performance tracked?",
        answer:
          "Tracking depends on the platform, links, codes or tools involved. We agree the method and its limits up front so reporting stays clear about what can and cannot be attributed.",
      },
      {
        question: "Who manages the creators day to day?",
        answer:
          "The proposed scope sets out who handles outreach, briefs, approvals and payments. It may be 101 Social, your team or a shared arrangement.",
      },
    ],
    relatedWorkSlugs: [],
  },
  {
    slug: "events-activations",
    title: "Events & activations",
    navigationLabel: "Events & activations",
    group: "creative",
    summary:
      "Live and experiential moments with creator coverage planned around the idea, not bolted on after the venue is booked.",
    description:
      "A launch, dinner, pop-up or festival can give creators something real to respond to. We help plan the activation and coordinate creator coverage so the content feels spontaneous without leaving the brand brief to chance.",
    status: "draft",
    heroMedia: {
      slot: "service-events-activations · 4:5",
      label: "Live activation visual slot",
      ratio: "portrait",
      art: "portrait",
    },
    outcomes: [
      "A live moment that gives creators and communities a reason to pay attention.",
      "Creator attendance and content planned around a clear role, not a crowded step-and-repeat.",
      "Content from the activation that keeps working after the room empties.",
    ],
    inclusions: [
      "Activation concept development and guest experience planning.",
      "Creator selection, invitations and attendance coordination.",
      "Run-of-show, briefing and on-site coordination for creator coverage.",
      "Content capture plan, shot-list guidance and approval route.",
      "Post-event content delivery and a short review of what worked.",
    ],
    process: [
      {
        title: "Define the moment",
        description:
          "We agree why the activation exists, who it is for and what creators should experience or discover.",
      },
      {
        title: "Design and invite",
        description:
          "The format, guest list and creator roles are shaped together, with invitations and terms confirmed early.",
      },
      {
        title: "Deliver on the day",
        description:
          "We coordinate the run of show, creator briefings, on-site contacts and capture plan so everyone knows what is happening.",
      },
      {
        title: "Extend and review",
        description:
          "Content is approved, shared and reviewed so the activation leaves useful assets and clear lessons.",
      },
    ],
    faqs: [
      {
        question: "Do you produce the whole event?",
        answer:
          "The proposed scope can range from creator coverage within your existing event plan to fuller activation planning and delivery. Event production, venues and suppliers are confirmed in the proposal where relevant.",
      },
      {
        question: "How many creators should attend?",
        answer:
          "Enough to do justice to the moment without overcrowding it. We recommend a mix based on the concept, venue capacity and content goals.",
      },
      {
        question: "What about on-site permissions and safety?",
        answer:
          "Creator access, filming permissions, venue rules and safety briefings are agreed before the event. Both the brand and creators should know what is expected and where they can film.",
      },
      {
        question: "Can the content be boosted afterwards?",
        answer:
          "Yes, when usage rights allow. We plan paid usage alongside the creator agreements so any post-event amplification is cleared in advance.",
      },
    ],
    relatedWorkSlugs: [],
  },
  {
    slug: "process",
    title: "Our process",
    navigationLabel: "Our process",
    group: "strategy",
    summary:
      "Four working phases — align, find, build and learn — that keep scope, approvals and reporting visible from day one.",
    description:
      "The same disciplined rhythm sits behind every engagement, whether it is a single campaign or an ongoing program. The labels are simple on purpose: everyone should know where the work stands, what is needed from the brand team and what happens next.",
    status: "draft",
    heroMedia: {
      slot: "service-process · 4:5",
      label: "Planning workshop visual slot",
      ratio: "portrait",
      art: "portrait",
    },
    outcomesTitle: "What a clear process gives you",
    outcomes: [
      "Fewer surprises: scope, decisions and success measures are agreed before work starts.",
      "Faster decisions: each phase has a clear owner, approval route and expected output.",
      "Better learning: results and lessons are reviewed together, not left in a spreadsheet.",
    ],
    inclusionsTitle: "What we need from your team",
    inclusionsLead:
      "A process works best when roles are clear on both sides. These are the commitments we ask brand teams to bring to the engagement.",
    inclusions: [
      "One named decision-maker who can sign off scope, creative and timeline.",
      "A kick-off session with access to the people closest to the product and audience.",
      "Timely feedback within agreed review windows, consolidated by the brand team.",
      "Access to relevant brand guidelines, product information and performance data.",
      "A short wrap-up session to review outcomes and agree what happens next.",
    ],
    processTitle: "Four phases from brief to learning.",
    process: [
      {
        title: "Align on goals",
        description:
          "We agree the audience, ambition, budget shape, roles and measures before any outreach begins. This is where scope and assumptions are made explicit.",
      },
      {
        title: "Find the right voices",
        description:
          "We translate the brief into clear fit criteria, research the field and shortlist creators or ideas with a documented rationale.",
      },
      {
        title: "Build and activate",
        description:
          "Creative is shaped with creators, approvals are coordinated and the work launches against a shared plan.",
      },
      {
        title: "Learn and optimize",
        description:
          "We review what resonated, distinguish data from assumptions and document improvements for the next round.",
      },
    ],
    faqs: [
      {
        question: "Is this a fixed process or a separate service?",
        answer:
          "The four phases describe how we work rather than a product you buy on its own. They apply across the proposed service areas on this site.",
      },
      {
        question: "How long does each phase take?",
        answer:
          "Timing depends on the scale of the engagement, approval speed and creator availability. A proposed timeline is agreed in writing before work starts.",
      },
      {
        question: "What happens if the brief changes mid-project?",
        answer:
          "We flag the impact on scope, timing and cost early and agree any change in writing. A clear process should make changes easier to manage, not hide them.",
      },
      {
        question: "Which tools do you use to manage the work?",
        answer:
          "The toolset is agreed at kick-off and kept practical for the team involved. We do not publish or promise any proprietary platform.",
      },
    ],
    relatedWorkSlugs: [],
  },
  {
    slug: "measurement",
    title: "Reporting & measurement",
    navigationLabel: "Reporting & measurement",
    group: "strategy",
    summary:
      "Measurement frameworks, clean reporting and honest attribution, built around the definitions that matter to your brief.",
    description:
      "Numbers only help when everyone agrees what they mean. We define success before launch, pull from sources we can actually access and report with the scope, period and limitations made plain.",
    status: "draft",
    heroMedia: {
      slot: "service-measurement · 4:5",
      label: "Measurement review visual slot",
      ratio: "portrait",
      art: "portrait",
    },
    outcomesTitle: "What good measurement gives you",
    outcomes: [
      "A shared definition of success agreed before spend starts.",
      "Reporting that shows what happened, where the data came from and what remains uncertain.",
      "Practical recommendations grounded in evidence, not vanity totals.",
    ],
    inclusions: [
      "Measurement framework, KPI definitions and data-source map.",
      "Tracking plan and verification of what can be captured.",
      "Campaign reporting at an agreed cadence with clear visual summaries.",
      "Post-campaign review session and written learnings.",
      "Attribution notes setting out models, windows and limits.",
    ],
    process: [
      {
        title: "Define what matters",
        description:
          "We agree the questions the brand needs answered and translate them into a small set of meaningful measures.",
      },
      {
        title: "Check the data sources",
        description:
          "We map where each number comes from, what it covers and where gaps or differences exist.",
      },
      {
        title: "Track in flight",
        description:
          "Live activity is monitored against the agreed definitions, with anomalies flagged rather than smoothed over.",
      },
      {
        title: "Report and interpret",
        description:
          "At the agreed checkpoints we present results with scope, period, sources and caveats, then agree what to do next.",
      },
    ],
    faqs: [
      {
        question: "Can you prove the exact return on a creator campaign?",
        answer:
          "Not always with certainty. Attribution is affected by other activity, platforms, tracking limits and time. We report what the data supports and say plainly where certainty ends.",
      },
      {
        question: "Which metrics do you report?",
        answer:
          "We propose a small set tied to the objective, such as reach, engagement quality, clicks, conversions or branded search where data allows. The final list is agreed in the measurement framework.",
      },
      {
        question: "Do you use platform data or third-party tools?",
        answer:
          "Where approved access exists we use platform reporting and agreed third-party sources. We do not scrape private data or add tracking without an approved consent approach.",
      },
      {
        question: "How often should we report?",
        answer:
          "Cadence follows the engagement — in-flight checkpoints for a live campaign and a fuller wrap-up at the end. Reporting dates are agreed before launch.",
      },
    ],
    relatedWorkSlugs: [],
  },
];

export function getService(slug: ServiceSlug): Service {
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    throw new Error(`Unknown service slug: ${slug}`);
  }

  return service;
}

export type ServiceHubModel = {
  id: string;
  title: string;
  description: string;
};

export type ServiceHubContent = {
  previewLabel: string;
  previewText: string;
  eyebrow: string;
  title: string;
  summary: string;
  description: string;
  heroMedia: MediaPlaceholder;
  heroNote: string;
  offeringsTitle: string;
  offeringsLead: string;
  modelsTitle: string;
  modelsLead: string;
  models: ServiceHubModel[];
  modelsNote: string;
  platformsTitle: string;
  platformsLead: string;
  platformsNote: string;
  faqsTitle: string;
  faqsLead: string;
  faqs: FaqItem[];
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

export const serviceHub: ServiceHubContent = {
  previewLabel: "Phase 4 · Services hub review",
  previewText:
    "Draft services hub copy for owner review. Offerings and engagement models are proposed, pending owner confirmation, and the visual slot remains pending approval.",
  eyebrow: "Services overview",
  title: "Services",
  summary:
    "Eight connected capabilities — from creator sourcing and content production to the process and measurement that hold a campaign together.",
  description:
    "Every engagement starts with the brief, not a fixed package. The services below are the areas currently proposed for 101 Social; final scope is confirmed with the owner before launch.",
  heroMedia: {
    slot: "capabilities-strategy · 4:5",
    label: "Services overview visual slot",
    ratio: "portrait",
    art: "portrait",
  },
  heroNote:
    "Draft services overview — pending owner confirmation. Service pages describe proposed scope only.",
  offeringsTitle: "Three groups, one connected team.",
  offeringsLead:
    "Campaigns, creative and strategy sit together so the idea, the creator mix and the measure do not drift apart.",
  modelsTitle: "Shaped around the brief, not a fixed package.",
  modelsLead:
    "Draft ways a 101 Social engagement could be structured. Which models are offered is pending owner confirmation.",
  models: [
    {
      id: "campaign-sprint",
      title: "Campaign sprint",
      description:
        "A time-bound launch or seasonal moment, from brief and creator mix through delivery and wrap-up.",
    },
    {
      id: "always-on-partnership",
      title: "Always-on partnership",
      description:
        "A steady rhythm with a small group of creators, reviewed and refreshed over time.",
    },
    {
      id: "advisory-measurement",
      title: "Advisory & measurement",
      description:
        "Planning, measurement frameworks and reporting for teams running creator work in-house.",
    },
  ],
  modelsNote:
    "Draft engagement models — no pricing, minimum spend or turnaround time is published until confirmed.",
  platformsTitle: "Platform focus, proposed.",
  platformsLead:
    "Plain-text platform pages explore how we could work across the channels most relevant to the brief. No partnership or certification is implied.",
  platformsNote:
    "Proposed platform focus — pending owner confirmation. No platform logos, partnerships or certifications are implied.",
  faqsTitle: "Questions worth asking early.",
  faqsLead:
    "Short answers about how the proposed services fit together. More detail is confirmed in a written proposal.",
  faqs: [
    {
      question: "Which services are available now?",
      answer:
        "The eight service pages describe proposed areas of work for 101 Social. Final offerings are still pending owner confirmation, and this preview site does not yet collect inquiries.",
    },
    {
      question: "Can services be combined?",
      answer:
        "Yes in principle. A campaign often brings together creator sourcing, content production and measurement. The exact mix should follow the brief rather than a preset bundle.",
    },
    {
      question: "Do you work on one platform or several?",
      answer:
        "Platform pages for Instagram, TikTok and YouTube describe the formats and considerations we would weigh. Any platform focus is pending confirmation; no partnership or certification with a platform is implied.",
    },
    {
      question: "How is success measured?",
      answer:
        "Measures are agreed before work starts and reported with scope, period, source and caveats. We do not publish benchmarks or performance claims for work that has not been verified.",
    },
  ],
  closing: {
    eyebrow: "Start a conversation",
    title: "Have a brief in mind?",
    text: "Tell us what you are launching, who you want to reach and where you are starting from. We will help you find the right place to begin.",
    primaryLabel: "Start a campaign",
    primaryHref: "/contact",
    secondaryLabel: "About 101 Social",
    secondaryHref: "/about",
    note: "Inquiry pages are holding pages for now — no forms or data collection yet.",
  },
};
