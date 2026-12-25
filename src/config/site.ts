import type { TeamMember } from "@/types/content";

/**
 * Central business configuration.
 *
 * Bracketed values are intentional placeholders for details the owner has not
 * supplied. Never infer them from the reference site or from public records.
 */
export const site = {
  name: "101 Social",
  legalName: "[LEGAL COMPANY NAME]",
  tagline: "[APPROVED TAGLINE]",
  origin: "[WEBSITE DOMAIN]",
  email: "[CONTACT EMAIL]",
  phone: "[PHONE NUMBER]",
  whatsapp: "[WHATSAPP NUMBER]",
  location: "[CITY, COUNTRY]",
  address: "[BUSINESS ADDRESS]",
  officeHours: "[OFFICE HOURS]",
  serviceRegions: "[SERVICE REGIONS]",
  foundedYear: "[FOUNDING YEAR]",
  founder: "[FOUNDER NAME]",
  team: [] as TeamMember[],
  logo: null as string | null,
  social: {
    instagram: "[INSTAGRAM URL]",
    tiktok: "[TIKTOK URL]",
    youtube: "[YOUTUBE URL]",
    linkedin: "[LINKEDIN URL]",
    facebook: "[FACEBOOK URL]",
  },
} as const;

export type SiteFieldValue = string | null | undefined;
export type ContactChannel = "email" | "phone" | "whatsapp";

const PLACEHOLDER_PATTERN = /^\[[^\]]+\]$/;

export function isPlaceholder(value: SiteFieldValue): boolean {
  return typeof value === "string" && PLACEHOLDER_PATTERN.test(value.trim());
}

export function isConfiguredValue(value: SiteFieldValue): value is string {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    !isPlaceholder(value)
  );
}

/**
 * Returns a safe contact link only when the matching detail is configured.
 * Development placeholders therefore never become clickable or crawlable.
 */
export function getContactHref(channel: ContactChannel): string | null {
  const value = site[channel];

  if (!isConfiguredValue(value)) {
    return null;
  }

  const trimmed = value.trim();

  if (channel === "email") {
    return `mailto:${trimmed}`;
  }

  const dialable = trimmed.replace(/[^\d+]/g, "");

  if (channel === "whatsapp") {
    const digits = dialable.replace(/\D/g, "");
    return digits ? `https://wa.me/${digits}` : null;
  }

  return dialable ? `tel:${dialable}` : null;
}
