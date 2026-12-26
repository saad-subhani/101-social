import { expect, test } from "@playwright/test";
import { allNavigationHrefs } from "../src/config/navigation";
import { routePreviews } from "../src/config/route-previews";
import { publishedArticles } from "../src/content/insights";
import { platforms } from "../src/content/platforms";
import { services } from "../src/content/services";
import { publishedCaseStudies } from "../src/content/work";

const draftRoutes = [
  "/services",
  ...services.map((service) => `/services/${service.slug}`),
  ...platforms.map((platform) => `/platforms/${platform.slug}`),
  "/about",
];

const phase5IndexRoutes = ["/work", "/insights"];

const holdingRoutes = Object.keys(routePreviews);

test.describe("Phase 4/5 draft routes, holding pages and 404", () => {
  test("navigation covers the homepage, 13 Phase 4 drafts, 2 Phase 5 indexes and 3 holding routes", () => {
    expect(draftRoutes).toHaveLength(13);
    expect(holdingRoutes.sort()).toEqual(["/contact", "/creators", "/press"]);
    expect(allNavigationHrefs).toHaveLength(19);
    expect(new Set(allNavigationHrefs).size).toBe(19);
    expect([...allNavigationHrefs].sort()).toEqual(
      ["/", ...draftRoutes, ...phase5IndexRoutes, ...holdingRoutes].sort(),
    );
    expect(allNavigationHrefs).not.toContain("/news");
    expect(allNavigationHrefs).not.toContain(
      `/work/${publishedCaseStudies[0].slug}`,
    );
    expect(allNavigationHrefs).not.toContain(
      `/insights/${publishedArticles[0].slug}`,
    );

    for (const [path, preview] of Object.entries(routePreviews)) {
      expect(preview.path).toBe(path);
      expect(preview.title).toBeTruthy();
      expect(preview.summary).toBeTruthy();
      expect(preview.planned).toBeTruthy();
    }
  });

  test("every linked route returns 200 with noindex, one visible h1 and no forms", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    const browserErrors: string[] = [];
    const externalRequests: string[] = [];
    const origin = new URL(
      test.info().project.use.baseURL ?? "http://127.0.0.1:3100",
    ).origin;

    page.on("pageerror", (error) => browserErrors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") browserErrors.push(message.text());
    });
    page.on("request", (request) => {
      const url = request.url();
      if (
        !url.startsWith(origin) &&
        !url.startsWith("data:") &&
        !url.startsWith("blob:")
      ) {
        externalRequests.push(url);
      }
    });

    for (const href of allNavigationHrefs) {
      const response = await page.goto(href, { waitUntil: "domcontentloaded" });
      expect(response?.status(), `${href} status`).toBe(200);
      await expect(
        page.locator('meta[name="robots"]').first(),
        `${href} robots`,
      ).toHaveAttribute("content", /noindex/);
      await expect(
        page.locator('meta[name="robots"]').first(),
        `${href} nofollow`,
      ).toHaveAttribute("content", /nofollow/);
      await expect(page.locator("h1"), `${href} h1 count`).toHaveCount(1);
      await expect(page.locator("h1")).toBeVisible();
      expect(
        await page.locator("form, input, textarea, select").count(),
        `${href} form controls`,
      ).toBe(0);
      expect(
        await page.locator("main img, main video, main iframe, main canvas").count(),
        `${href} unapproved media`,
      ).toBe(0);

      const holdingLabel = page.getByText("Holding page · Phase 5", {
        exact: true,
      });
      if (holdingRoutes.includes(href)) {
        await expect(holdingLabel, `${href} holding label`).toBeVisible();
        await expect(
          page.getByRole("link", { name: "Back to the homepage" }),
        ).toHaveAttribute("href", "/");
      } else {
        await expect(holdingLabel, `${href} is not a holding page`).toHaveCount(0);
      }

      const targets = await page
        .locator("a[href]")
        .evaluateAll((anchors) =>
          anchors.map((anchor) => anchor.getAttribute("href") ?? ""),
        );
      for (const target of targets) {
        expect(
          target.startsWith("/") || target.startsWith("#"),
          `${href} has non-internal link ${target}`,
        ).toBe(true);
        expect(target.startsWith("//")).toBe(false);
      }
    }

    expect(externalRequests).toEqual([]);
    expect(browserErrors).toEqual([]);
  });

  test("holding page explains its status and links back to the homepage", async ({
    page,
  }) => {
    const preview = routePreviews["/press"];
    await page.goto("/press");
    await expect(page).toHaveTitle("Press & media | 101 Social");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Press & media",
        exact: true,
      }),
    ).toBeVisible();
    await expect(
      page.getByText("Holding page · Phase 5", { exact: true }),
    ).toBeVisible();
    await expect(page.getByText(preview.summary)).toBeVisible();
    await expect(page.getByText(preview.planned)).toBeVisible();
    await expect(page.getByText("Reserved · noindex")).toBeVisible();

    const backLink = page.getByRole("link", {
      name: "Back to the homepage",
    });
    await expect(backLink).toHaveAttribute("href", "/");
    await backLink.click();
    await expect(page).toHaveURL(/\/$/);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Make culture your next campaign.",
      }),
    ).toBeVisible();
  });

  test("inquiry holding pages state that nothing is collected", async ({
    page,
  }) => {
    for (const href of ["/contact", "/creators", "/press"]) {
      await page.goto(href);
      await expect(
        page.getByText("Holding page · Phase 5", { exact: true }),
      ).toBeVisible();
      await expect(
        page.getByText("Not built — nothing is collected"),
      ).toBeVisible();
      expect(await page.locator("form").count()).toBe(0);
      expect(await page.locator("input, textarea, select").count()).toBe(0);
    }
  });

  test("holding pages do not overflow at 320px or 768px", async ({ page }) => {
    test.setTimeout(90_000);
    for (const path of holdingRoutes) {
      for (const width of [320, 768]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path, { waitUntil: "load" });
        const metrics = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));
        expect(
          metrics.scrollWidth,
          `${path} overflow at ${width}px`,
        ).toBeLessThanOrEqual(metrics.clientWidth);
      }
    }
  });

  test("unknown routes return a real 404 with noindex and a working way back", async ({
    page,
  }) => {
    const response = await page.goto("/phase-5-unknown-route");
    expect(response?.status()).toBe(404);

    const robotTags = await page
      .locator('meta[name="robots"]')
      .evaluateAll((tags) =>
        tags.map((tag) => tag.getAttribute("content") ?? ""),
      );
    expect(robotTags.length).toBeGreaterThan(0);
    expect(robotTags.every((content) => /noindex/.test(content))).toBe(true);

    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      /isn't part of the plan/i,
    );
    await expect(
      page.getByText(
        /draft pages for services, platforms, About, work concepts and insights are open for review/i,
      ),
    ).toBeVisible();
    await expect(
      page.getByText(/inquiry routes remain holding pages until later phases/i),
    ).toBeVisible();

    const backLink = page.getByRole("link", {
      name: "Back to the homepage",
    });
    await expect(backLink).toHaveAttribute("href", "/");
    await backLink.click();
    await expect(page).toHaveURL(/\/$/);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Make culture your next campaign.",
      }),
    ).toBeVisible();
  });
});
