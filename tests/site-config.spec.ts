import { expect, test } from "@playwright/test";
import {
  getContactHref,
  isConfiguredValue,
  isPlaceholder,
  site,
} from "../src/config/site";

test.describe("site configuration guards", () => {
  test("unfilled business details stay pending and never become links", () => {
    expect(isPlaceholder(site.origin)).toBe(true);
    expect(isPlaceholder(site.email)).toBe(true);
    expect(isConfiguredValue(site.email)).toBe(false);
    expect(isConfiguredValue(site.phone)).toBe(false);
    expect(isConfiguredValue(site.whatsapp)).toBe(false);
    expect(site.team).toHaveLength(0);
    expect(site.logo).toBeNull();

    expect(getContactHref("email")).toBeNull();
    expect(getContactHref("phone")).toBeNull();
    expect(getContactHref("whatsapp")).toBeNull();

    for (const url of Object.values(site.social)) {
      expect(isPlaceholder(url)).toBe(true);
      expect(isConfiguredValue(url)).toBe(false);
    }
  });

  test("configured values are detected without accepting brackets or blanks", () => {
    expect(isPlaceholder("[APPROVED TAGLINE]")).toBe(true);
    expect(isPlaceholder("Approved tagline")).toBe(false);
    expect(isConfiguredValue("")).toBe(false);
    expect(isConfiguredValue("   ")).toBe(false);
    expect(isConfiguredValue("[STILL PENDING]")).toBe(false);
    expect(isConfiguredValue("https://example.com")).toBe(true);
  });
});
