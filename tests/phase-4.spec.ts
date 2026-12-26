import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";
import { routePreviews } from "../src/config/route-previews";
import { aboutPage } from "../src/content/about";
import { platforms } from "../src/content/platforms";
import {
  serviceGroupOrder,
  serviceGroups,
  serviceHub,
  services,
} from "../src/content/services";
import type { MediaPlaceholder } from "../src/types/content";
import { publishedArticles } from "../src/content/insights";
import { publishedCaseStudies } from "../src/content/work";

const manifest = JSON.parse(
  fs.readFileSync(
    path.join(process.cwd(), "docs", "asset-manifest.json"),
    "utf8",
  ),
) as { assets: Array<{ id: string; status: string }> };

const draftRoutes = [
  "/services",
  ...services.map((service) => `/services/${service.slug}`),
  ...platforms.map((platform) => `/platforms/${platform.slug}`),
  "/about",
];

const builtRoutes = new Set([
  "/",
  ...draftRoutes,
  "/work",
  ...publishedCaseStudies.map((caseStudy) => `/work/${caseStudy.slug}`),
  "/insights",
  ...publishedArticles.map((article) => `/insights/${article.slug}`),
  "/news",
  ...Object.keys(routePreviews),
]);

function trackBrowserErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  return errors;
}

async function expectHonestMedia(page: Page, placeholder: MediaPlaceholder) {
  const figures = page.locator("main figure");
  await expect(figures).toHaveCount(1);
  const figure = figures.first();
  await expect(figure).toHaveAttribute("data-media-slot", placeholder.slot);
  await expect(figure).toContainText("Media pending");
  await expect(figure).toContainText(placeholder.label);
  await expect(figure.locator("figcaption")).not.toBeEmpty();

  expect(await page.locator("img, video, iframe, canvas").count()).toBe(0);
  expect(await page.getByRole("button", { name: /play|watch/i }).count()).toBe(0);
  expect(await page.locator("form, input, textarea, select").count()).toBe(0);
  expect(
    await page
      .locator(
        'a[href^="http"], a[href^="mailto:"], a[href^="tel:"], a[href*="wa.me"]',
      )
      .count(),
  ).toBe(0);
  expect((await page.locator("body").textContent()) ?? "").not.toMatch(
    /101digital/i,
  );
}

async function expectBuiltInternalLinks(page: Page) {
  const targets = await page
    .locator("a[href]")
    .evaluateAll((anchors) =>
      anchors.map((anchor) => anchor.getAttribute("href") ?? ""),
    );
  for (const target of targets) {
    expect(
      target.startsWith("/") || target.startsWith("#"),
      `Non-internal link ${target}`,
    ).toBe(true);
    expect(target.startsWith("//")).toBe(false);
    if (target.startsWith("/")) {
      expect(
        builtRoutes.has(target.split("#")[0]),
        `Link points to an unbuilt route: ${target}`,
      ).toBe(true);
    }
  }
}

test.describe("Phase 4 content model", () => {
  test("typed content is complete, original and mapped to pending media slots", () => {
    expect(services).toHaveLength(8);
    expect(new Set(services.map((service) => service.slug)).size).toBe(8);
    expect(new Set(services.map((service) => service.title)).size).toBe(8);
    expect(serviceGroupOrder).toEqual(["campaigns", "creative", "strategy"]);

    for (const group of serviceGroupOrder) {
      expect(serviceGroups[group].title).toBeTruthy();
      expect(serviceGroups[group].description).toBeTruthy();
      expect(services.some((service) => service.group === group)).toBe(true);
    }

    for (const service of services) {
      expect(service.status).toBe("draft");
      expect(serviceGroupOrder).toContain(service.group);
      expect(service.summary.length).toBeGreaterThan(60);
      expect(service.description.length).toBeGreaterThan(80);
      expect(
        service.heroMedia.slot.startsWith(`service-${service.slug} · `),
      ).toBe(true);
      expect(service.heroMedia.ratio).toBe("portrait");
      expect(service.outcomes.length).toBeGreaterThanOrEqual(3);
      expect(service.inclusions.length).toBeGreaterThanOrEqual(3);
      expect(service.process).toHaveLength(4);
      expect(service.faqs.length).toBeGreaterThanOrEqual(3);
      expect(service.relatedWorkSlugs).toEqual([]);

      for (const step of service.process) {
        expect(step.title).toBeTruthy();
        expect(step.description.length).toBeGreaterThan(30);
      }
      for (const faq of service.faqs) {
        expect(faq.question).toMatch(/\?$/);
        expect(faq.answer.length).toBeGreaterThan(40);
      }
    }

    expect(platforms).toHaveLength(3);
    expect(platforms.map((platform) => platform.slug)).toEqual([
      "instagram",
      "tiktok",
      "youtube",
    ]);
    const serviceSlugs = new Set(services.map((service) => service.slug));
    for (const platform of platforms) {
      expect(platform.status).toBe("draft");
      expect(platform.eyebrow).toContain("Platform focus");
      expect(
        platform.heroMedia.slot.startsWith(`service-${platform.slug} · `),
      ).toBe(true);
      expect(platform.heroMedia.ratio).toBe("portrait");
      expect(platform.disclaimer).toMatch(/not affiliated/i);
      expect(platform.disclaimer).toMatch(/descriptive purposes only/i);
      expect(platform.formats.length).toBeGreaterThanOrEqual(4);
      expect(platform.selectionConsiderations.length).toBeGreaterThanOrEqual(5);
      expect(platform.faqs.length).toBeGreaterThanOrEqual(3);
      expect(platform.relatedServiceSlugs.length).toBeGreaterThanOrEqual(2);
      for (const slug of platform.relatedServiceSlugs) {
        expect(serviceSlugs.has(slug), `${platform.slug} references ${slug}`).toBe(
          true,
        );
      }
    }

    expect(serviceHub.title).toBe("Services");
    expect(serviceHub.models).toHaveLength(3);
    expect(serviceHub.faqs.length).toBeGreaterThanOrEqual(4);

    expect(aboutPage.title).toBe("An agency built for the creator era.");
    expect(aboutPage.story.length).toBeGreaterThanOrEqual(1);
    expect(aboutPage.purposeParagraphs.length).toBeGreaterThanOrEqual(2);
    expect(aboutPage.beliefs).toHaveLength(3);
    expect(aboutPage.approachSteps).toHaveLength(4);
    expect(aboutPage.differentiators).toHaveLength(3);

    for (const href of [
      serviceHub.closing.primaryHref,
      serviceHub.closing.secondaryHref,
      aboutPage.closing.primaryHref,
      aboutPage.closing.secondaryHref,
    ]) {
      expect(builtRoutes.has(href), `Closing CTA target ${href}`).toBe(true);
    }

    const copy = JSON.stringify({ services, platforms, serviceHub, aboutPage });
    expect(copy).not.toMatch(/101digital/i);
    expect(copy).not.toMatch(/https?:\/\//i);
    expect(copy).not.toMatch(/hireinfluence/i);

    const manifestStatus = new Map(
      manifest.assets.map((asset) => [asset.id, asset.status]),
    );
    const placeholders: MediaPlaceholder[] = [
      serviceHub.heroMedia,
      ...services.map((service) => service.heroMedia),
      ...platforms.map((platform) => platform.heroMedia),
      aboutPage.heroMedia,
    ];
    expect(placeholders).toHaveLength(13);
    const slotIds = placeholders.map(
      (placeholder) => placeholder.slot.split(" · ")[0],
    );
    expect(new Set(slotIds).size).toBe(13);
    for (const placeholder of placeholders) {
      const slotId = placeholder.slot.split(" · ")[0];
      expect(
        manifestStatus.get(slotId),
        `Manifest slot ${slotId}`,
      ).toBe("pending_approval");
      expect(placeholder.label.length).toBeGreaterThan(8);
      expect(placeholder.ratio).toBe("portrait");
    }
  });
});

test.describe("Phase 4 draft templates", () => {
  test("services hub presents grouped offerings, engagement models and platform focus", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const errors = trackBrowserErrors(page);

    const response = await page.goto("/services", { waitUntil: "networkidle" });
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle("Services | 101 Social");
    await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute(
      "content",
      /noindex/,
    );
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(
      page.getByRole("heading", { level: 1, name: "Services", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByText(serviceHub.previewLabel, { exact: true }),
    ).toBeVisible();

    const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
    await expect(breadcrumb.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/",
    );
    await expect(breadcrumb.locator('[aria-current="page"]')).toHaveText(
      "Services",
    );

    const hero = page.locator('[data-section="hero"]');
    await expect(
      hero.getByRole("link", { name: "Start a campaign" }),
    ).toHaveAttribute("href", "/contact");
    await expect(
      hero.getByRole("link", { name: "See our process" }),
    ).toHaveAttribute("href", "/services/process");
    await expectHonestMedia(page, serviceHub.heroMedia);

    await expect(page.getByTestId("service-group")).toHaveCount(3);
    for (const group of serviceGroupOrder) {
      await expect(
        page.getByRole("heading", {
          level: 3,
          name: serviceGroups[group].title,
          exact: true,
        }),
      ).toBeVisible();
    }

    const serviceCards = page.getByTestId("service-card");
    await expect(serviceCards).toHaveCount(8);
    const serviceHrefs = await serviceCards
      .locator("a")
      .evaluateAll((anchors) =>
        anchors.map((anchor) => anchor.getAttribute("href")),
      );
    expect(serviceHrefs.sort()).toEqual(
      services.map((service) => `/services/${service.slug}`).sort(),
    );
    await expect(serviceCards.first()).toContainText(services[0].title);

    const models = page.getByTestId("engagement-model");
    await expect(models).toHaveCount(3);
    await expect(models.first()).toContainText(serviceHub.models[0].title);
    await expect(page.getByTestId("models-note")).toContainText(
      serviceHub.modelsNote,
    );
    await expect(page.getByTestId("models-note")).toContainText(
      /no pricing, minimum spend or turnaround time/i,
    );

    const platformCards = page.getByTestId("platform-card");
    await expect(platformCards).toHaveCount(3);
    const platformHrefs = await platformCards
      .locator("a")
      .evaluateAll((anchors) =>
        anchors.map((anchor) => anchor.getAttribute("href")),
      );
    expect(platformHrefs.sort()).toEqual(
      platforms.map((platform) => `/platforms/${platform.slug}`).sort(),
    );
    await expect(page.getByTestId("platforms-note")).toContainText(
      /no platform logos, partnerships or certifications/i,
    );

    const faqItems = page.getByTestId("faq-item");
    await expect(faqItems).toHaveCount(serviceHub.faqs.length);
    await expect(faqItems.first()).toContainText(serviceHub.faqs[0].question);

    const closing = page.locator('[data-section="closing-cta"]');
    await expect(
      closing.getByRole("link", { name: "Start a campaign" }),
    ).toHaveAttribute("href", "/contact");
    await expect(
      closing.getByRole("link", { name: "About 101 Social" }),
    ).toHaveAttribute("href", "/about");

    await expect(
      page.getByText("Holding page · Phase 4", { exact: true }),
    ).toHaveCount(0);
    await expectBuiltInternalLinks(page);
    expect(errors).toEqual([]);
  });

  test("all eight service detail pages render draft sections with honest media and an empty work state", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    const errors = trackBrowserErrors(page);

    for (const service of services) {
      const href = `/services/${service.slug}`;
      const response = await page.goto(href, {
        waitUntil: "domcontentloaded",
      });
      expect(response?.status(), `${href} status`).toBe(200);
      await expect(page, `${href} title`).toHaveTitle(
        `${service.title} | 101 Social`,
      );
      await expect(
        page.locator('meta[name="robots"]').first(),
        `${href} robots`,
      ).toHaveAttribute("content", /noindex/);
      await expect(page.locator("h1"), `${href} h1 count`).toHaveCount(1);
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: service.title,
          exact: true,
        }),
      ).toBeVisible();
      await expect(
        page.getByText("Phase 4 · Service page review", { exact: true }),
      ).toBeVisible();

      const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
      await expect(
        breadcrumb.getByRole("link", { name: "Home" }),
        `${href} home crumb`,
      ).toHaveAttribute("href", "/");
      await expect(
        breadcrumb.getByRole("link", { name: "Services" }),
        `${href} services crumb`,
      ).toHaveAttribute("href", "/services");
      await expect(
        breadcrumb.locator('[aria-current="page"]'),
        `${href} current crumb`,
      ).toHaveText(service.title);

      await expectHonestMedia(page, service.heroMedia);

      const outcomes = page.getByTestId("outcome-item");
      await expect(outcomes, `${href} outcomes`).toHaveCount(
        service.outcomes.length,
      );
      await expect(outcomes.first()).toContainText(service.outcomes[0]);
      await expect(
        page.getByRole("heading", {
          level: 2,
          name:
            service.outcomesTitle ?? "What this service is built to change.",
          exact: true,
        }),
      ).toBeVisible();

      const inclusions = page.getByTestId("inclusion-list").locator("li");
      await expect(inclusions, `${href} inclusions`).toHaveCount(
        service.inclusions.length,
      );
      await expect(inclusions.first()).toContainText(service.inclusions[0]);
      await expect(
        page.getByRole("heading", {
          level: 2,
          name: service.inclusionsTitle ?? "What the engagement can include.",
          exact: true,
        }),
      ).toBeVisible();

      const processList = page.getByTestId("process-list");
      await expect(processList.locator("li"), `${href} process steps`).toHaveCount(
        service.process.length,
      );
      await expect(processList.first()).toContainText(service.process[0].title);
      await expect(
        page.getByRole("heading", {
          level: 2,
          name: service.processTitle ?? "A clear path from brief to delivery.",
          exact: true,
        }),
      ).toBeVisible();

      const workEmpty = page.getByTestId("related-work-empty");
      await expect(workEmpty, `${href} empty work state`).toBeVisible();
      await expect(workEmpty).toContainText("No approved case studies");
      await expect(
        workEmpty.getByRole("link", { name: "Visit the work archive" }),
      ).toHaveAttribute("href", "/work");

      const faqItems = page.getByTestId("faq-item");
      await expect(faqItems, `${href} faqs`).toHaveCount(service.faqs.length);
      await expect(faqItems.first()).toContainText(service.faqs[0].answer);
      await expect(
        page.getByRole("heading", {
          level: 2,
          name: service.faqsTitle ?? "Questions worth asking early.",
          exact: true,
        }),
      ).toBeVisible();

      const closing = page.locator('[data-section="closing-cta"]');
      await expect(
        closing.getByRole("link", { name: "Start a campaign" }),
      ).toHaveAttribute("href", "/contact");
      await expect(
        closing.getByRole("link", { name: "Explore all services" }),
      ).toHaveAttribute("href", "/services");

      await expect(
        page.getByText("Holding page · Phase 4", { exact: true }),
      ).toHaveCount(0);
      await expectBuiltInternalLinks(page);
    }

    expect(errors).toEqual([]);
  });

  test("all three platform pages carry non-affiliation notes, formats and related services", async ({
    page,
  }) => {
    test.setTimeout(120_000);
    const errors = trackBrowserErrors(page);

    for (const platform of platforms) {
      const href = `/platforms/${platform.slug}`;
      const response = await page.goto(href, {
        waitUntil: "domcontentloaded",
      });
      expect(response?.status(), `${href} status`).toBe(200);
      await expect(page, `${href} title`).toHaveTitle(
        `${platform.name} | 101 Social`,
      );
      await expect(
        page.locator('meta[name="robots"]').first(),
        `${href} robots`,
      ).toHaveAttribute("content", /noindex/);
      await expect(page.locator("h1"), `${href} h1 count`).toHaveCount(1);
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: platform.name,
          exact: true,
        }),
      ).toBeVisible();
      await expect(
        page.getByText("Phase 4 · Platform page review", { exact: true }),
      ).toBeVisible();

      const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
      await expect(
        breadcrumb.getByRole("link", { name: "Home" }),
        `${href} home crumb`,
      ).toHaveAttribute("href", "/");
      await expect(
        breadcrumb.getByRole("link", { name: "Services" }),
        `${href} services crumb`,
      ).toHaveAttribute("href", "/services");
      await expect(
        breadcrumb.locator('[aria-current="page"]'),
        `${href} current crumb`,
      ).toHaveText(platform.name);

      const disclaimer = page.getByTestId("platform-disclaimer");
      await expect(disclaimer, `${href} disclaimer`).toBeVisible();
      await expect(disclaimer).toContainText(platform.disclaimer);
      await expect(disclaimer).toContainText(/not affiliated/i);

      await expectHonestMedia(page, platform.heroMedia);

      const formats = page.getByTestId("format-card");
      await expect(formats, `${href} formats`).toHaveCount(
        platform.formats.length,
      );
      await expect(formats.first()).toContainText(platform.formats[0].title);
      await expect(
        page.getByRole("heading", {
          level: 2,
          name: platform.formatsTitle,
          exact: true,
        }),
      ).toBeVisible();

      const considerations = page
        .getByTestId("consideration-list")
        .locator("li");
      await expect(considerations, `${href} considerations`).toHaveCount(
        platform.selectionConsiderations.length,
      );
      await expect(considerations.first()).toContainText(
        platform.selectionConsiderations[0],
      );

      const relatedCards = page.getByTestId("related-service-card");
      await expect(relatedCards, `${href} related services`).toHaveCount(
        platform.relatedServiceSlugs.length,
      );
      const relatedHrefs = await relatedCards
        .locator("a")
        .evaluateAll((anchors) =>
          anchors.map((anchor) => anchor.getAttribute("href")),
        );
      expect(relatedHrefs.sort()).toEqual(
        platform.relatedServiceSlugs
          .map((slug) => `/services/${slug}`)
          .sort(),
      );

      const faqItems = page.getByTestId("faq-item");
      await expect(faqItems, `${href} faqs`).toHaveCount(platform.faqs.length);
      await expect(faqItems.first()).toContainText(platform.faqs[0].question);

      const closing = page.locator('[data-section="closing-cta"]');
      await expect(
        closing.getByRole("link", { name: "Start a campaign" }),
      ).toHaveAttribute("href", "/contact");
      await expect(
        closing.getByRole("link", { name: "Explore all services" }),
      ).toHaveAttribute("href", "/services");

      await expect(
        page.getByText("Holding page · Phase 4", { exact: true }),
      ).toHaveCount(0);
      await expectBuiltInternalLinks(page);
    }

    expect(errors).toEqual([]);
  });

  test("About page tells the draft story and keeps unverified trust details hidden", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const errors = trackBrowserErrors(page);

    const response = await page.goto("/about", { waitUntil: "networkidle" });
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle("About | 101 Social");
    await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute(
      "content",
      /noindex/,
    );
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "An agency built for the creator era.",
        exact: true,
      }),
    ).toBeVisible();
    await expect(
      page.getByText(aboutPage.previewLabel, { exact: true }),
    ).toBeVisible();

    const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
    await expect(breadcrumb.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/",
    );
    await expect(breadcrumb.locator('[aria-current="page"]')).toHaveText(
      "About",
    );

    const hero = page.locator('[data-section="hero"]');
    await expect(hero).toContainText(aboutPage.lead);
    await expect(
      hero.getByRole("link", { name: "Start a campaign" }),
    ).toHaveAttribute("href", "/contact");
    await expect(
      hero.getByRole("link", { name: "Explore services" }),
    ).toHaveAttribute("href", "/services");
    await expectHonestMedia(page, aboutPage.heroMedia);

    await expect(
      page.getByRole("heading", {
        level: 2,
        name: aboutPage.purposeTitle,
        exact: true,
      }),
    ).toBeVisible();
    await expect(page.getByTestId("purpose-statement")).toHaveText(
      aboutPage.purposeStatement,
    );

    const beliefs = page.getByTestId("belief-item");
    await expect(beliefs).toHaveCount(3);
    await expect(beliefs.first()).toContainText(aboutPage.beliefs[0].title);

    const approachList = page.getByTestId("approach-list");
    await expect(approachList.locator("li")).toHaveCount(4);
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: aboutPage.approachTitle,
        exact: true,
      }),
    ).toBeVisible();
    await expect(
      page
        .locator('[data-section="approach"]')
        .getByRole("link", { name: "Explore our process" }),
    ).toHaveAttribute("href", "/services/process");

    const differentiators = page.getByTestId("differentiator-card");
    await expect(differentiators).toHaveCount(3);
    await expect(differentiators.first()).toContainText(
      aboutPage.differentiators[0].title,
    );

    await expect(page.getByTestId("team-status")).toHaveText(
      "Pending verified details",
    );
    await expect(page.getByTestId("approved-partners")).toHaveCount(0);
    await expect(page.getByTestId("approved-testimonials")).toHaveCount(0);
    await expect(page.getByTestId("approved-awards")).toHaveCount(0);
    expect(await page.locator("main blockquote").count()).toBe(0);

    const closing = page.locator('[data-section="closing-cta"]');
    await expect(
      closing.getByRole("link", { name: "Start a campaign" }),
    ).toHaveAttribute("href", "/contact");
    await expect(
      closing.getByRole("link", { name: "Explore services" }),
    ).toHaveAttribute("href", "/services");

    const bodyText = (await page.locator("main").textContent()) ?? "";
    expect(bodyText).not.toMatch(/award-winning|trusted by|our clients/i);
    await expect(
      page.getByText("Holding page · Phase 4", { exact: true }),
    ).toHaveCount(0);
    await expectBuiltInternalLinks(page);
    expect(errors).toEqual([]);
  });

  test("Phase 4 draft pages stay within the viewport from 320px to 1920px", async ({
    page,
  }) => {
    test.setTimeout(240_000);

    async function expectNoOverflow(route: string, width: number) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route, { waitUntil: "load" });
      await page.evaluate(async () => {
        await document.fonts.ready;
      });
      const metrics = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(
        metrics.scrollWidth,
        `${route} overflow at ${width}px`,
      ).toBeLessThanOrEqual(metrics.clientWidth);
    }

    for (const route of draftRoutes) {
      for (const width of [320, 768]) {
        await expectNoOverflow(route, width);
      }
    }

    for (const route of [
      "/services",
      "/services/creator-sourcing",
      "/services/process",
      "/platforms/instagram",
      "/about",
    ]) {
      for (const width of [360, 390, 480, 1024, 1280, 1440, 1920]) {
        await expectNoOverflow(route, width);
      }
    }
  });
});
