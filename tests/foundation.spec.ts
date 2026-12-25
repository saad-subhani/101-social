import { expect, test } from "@playwright/test";

test.describe("Phase 1 foundation preview", () => {
  test("renders the scaffold with proposed tokens and noindex protection", async ({
    page,
  }) => {
    const browserErrors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") {
        browserErrors.push(message.text());
      }
    });
    page.on("pageerror", (error) => browserErrors.push(error.message));

    const response = await page.goto("/");
    expect(response?.status()).toBe(200);

    await expect(page).toHaveTitle(/101 Social/);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );

    await expect(
      page.getByRole("heading", { level: 1, name: /A steady base/i }),
    ).toBeVisible();
    await expect(page.getByText("Phase 1 · Foundation preview")).toBeVisible();

    // Palette and tokens are real CSS variables, not decorative labels.
    const tokens = await page.evaluate(() => {
      const styles = getComputedStyle(document.documentElement);
      return {
        ink: styles.getPropertyValue("--ink").trim().toUpperCase(),
        accent: styles.getPropertyValue("--accent").trim().toUpperCase(),
        heading: styles.getPropertyValue("--font-heading").trim(),
      };
    });
    expect(tokens.ink).toBe("#17231F");
    expect(tokens.accent).toBe("#DDFC67");
    expect(tokens.heading.toLowerCase()).toContain("manrope");
    await expect(
      page
        .getByRole("region", { name: "Proposed palette" })
        .getByRole("listitem"),
    ).toHaveCount(8);

    // Config placeholders are visible as pending, never exposed as live links.
    for (const key of [
      "origin",
      "legal-name",
      "email",
      "phone",
      "whatsapp",
      "location",
      "founder",
      "team",
      "instagram",
    ]) {
      await expect(page.getByTestId(`config-${key}`)).toContainText(
        "Pending owner input",
      );
    }
    expect(await page.locator('a[href^="mailto:"]').count()).toBe(0);
    expect(await page.locator('a[href^="tel:"]').count()).toBe(0);
    expect(await page.locator('a[href*="wa.me"]').count()).toBe(0);
    expect(await page.locator('a[href^="http"]').count()).toBe(0);

    expect(browserErrors).toEqual([]);
  });

  test("does not overflow at mobile or desktop widths", async ({ page }) => {
    const widths = [
      { width: 320, height: 700 },
      { width: 360, height: 800 },
      { width: 390, height: 844 },
      { width: 480, height: 900 },
      { width: 768, height: 900 },
      { width: 1024, height: 900 },
      { width: 1280, height: 900 },
      { width: 1440, height: 900 },
      { width: 1920, height: 1080 },
    ];

    for (const viewport of widths) {
      await page.setViewportSize(viewport);
      await page.goto("/");
      const metrics = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        headingSize: parseFloat(
          getComputedStyle(document.querySelector("h1")!).fontSize,
        ),
      }));

      expect(
        metrics.scrollWidth,
        `horizontal overflow at ${viewport.width}px`,
      ).toBeLessThanOrEqual(metrics.clientWidth);
      expect(metrics.headingSize).toBeGreaterThan(40);
    }
  });

  test("unknown routes return a real 404 with a way back", async ({ page }) => {
    const response = await page.goto("/phase-1-unknown-route");
    expect(response?.status()).toBe(404);

    const robotTags = await page
      .locator('meta[name="robots"]')
      .evaluateAll((tags) => tags.map((tag) => tag.getAttribute("content") ?? ""));
    expect(robotTags.length).toBeGreaterThan(0);
    expect(robotTags.every((content) => /noindex/.test(content))).toBe(true);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      /isn't part of the plan/i,
    );

    const backLink = page.getByRole("link", {
      name: "Back to the foundation preview",
    });
    await expect(backLink).toHaveAttribute("href", "/");
    await backLink.click();
    await expect(page).toHaveURL(/\/$/);
    await expect(
      page.getByRole("heading", { level: 1, name: /A steady base/i }),
    ).toBeVisible();
  });
});
