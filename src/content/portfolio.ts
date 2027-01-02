type PortfolioEntry = {
  category: string;
  headline: string;
  service: string;
  accent: string;
  cover?: string;
  detail?: string;
  alt: string;
  extra: [string, string][];
  reel?: string;
  films: [string, string];
};

export const portfolio: Record<string, PortfolioEntry> = {
  "morleys-heinz": {
    films: ["Heartwood Pub", "Northern Monk"],
    category: "Product launch", headline: "From the chicken shop to the supermarket.",
    service: "content-creation", accent: "#ffac76", cover: "morleys-sauce", detail: "morleys-watford",
    alt: "Sharing a meal at Morley’s in Watford", extra: [["80K", "likes"], ["6K", "shares"]],
  },
  "boom-battle-bar-stevenage-fc": {
    films: ["e.l.f.", "Samsung"],
    category: "Matchday activation", headline: "A half-time show the fans could play.",
    service: "events-brand-activations", accent: "#ff87ca", cover: "boom-table", detail: "stevenage-stadium",
    alt: "The pitch and stands at Stevenage FC", extra: [],
  },
  shazans: {
    films: ["eBay", "YBS"],
    category: "Ramadan campaign", headline: "Five films for the Ramadan shop.",
    service: "content-creation", accent: "#a5e89e", detail: "shazans-counter",
    alt: "Shazan’s halal counter inside a supermarket", extra: [["5", "short videos"], ["+7.6%", "sales during Ramadan"]],
  },
  "big-boys-kitchen": {
    films: ["Nike", "Heartwood Pub"],
    category: "Celebrity partnership", headline: "A world champion walks into a Slough restaurant.",
    service: "influencer-marketing", accent: "#ffae75",
    alt: "Artur Beterbiev at Big Boys Kitchen", extra: [["+17.7%", "engagement"]],
  },
  "karaama-fragrances": {
    films: ["Fragrance du Bois", "David Morris"],
    category: "Creator campaign", headline: "A local fragrance counter reaches overseas.",
    service: "influencer-marketing", accent: "#edcd98", detail: "karaama-store",
    alt: "The group at the Karaama Fragrances store", extra: [["20M+", "combined creator following"]],
  },
  brim: {
    films: ["e.l.f.", "Heartwood Pub"],
    category: "Restaurant openings", headline: "Opening night in two London neighbourhoods.",
    service: "events-brand-activations", accent: "#ffbc80",
    alt: "Guests at BRIM", extra: [["50+", "creators"], ["+34.6%", "engagement"]],
  },
  "watchseeker-uk": {
    films: ["Watches & Wonders", "Official Watches"],
    category: "Organic social", headline: "Finding the collectors behind the watches.",
    service: "social-media-management", accent: "#9ec6ff", reel: "watchseeker",
    alt: "WatchSeeker UK’s Instagram profile", extra: [["23.9K", "Instagram followers"], ["10M+", "profile visits"]],
  },
};
