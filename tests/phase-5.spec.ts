import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";
import { insightsPage, articles, insightCategories, publishedArticles, getPublishedArticle, getRelatedArticles, isPublishableArticle } from "../src/content/insights";
import { newsPage, newsUpdates, publishedNewsUpdates } from "../src/content/news";
import { platforms } from "../src/content/platforms";
import { services } from "../src/content/services";
import { workPage, caseStudies, workCategories, publishedCaseStudies, getPublishedCaseStudy, getRelatedCaseStudies, isPublishableCaseStudy } from "../src/content/work";
import { countItemsByCategory, resolveActiveCategory } from "../src/lib/category";
import type { Article, CaseStudy, MediaPlaceholder } from "../src/types/content";

const manifest = JSON.parse(
  fs.readFileSync(
    path.join(process.cwd(), "docs", "asset-manifest.json"),
    "utf8",
  ),
) as { assets: Array<{ id: string; status: string }> };

const manifestStatus = new Map(
  manifest.assets.map((asset) => [asset.id, asset.status]),
);

const builtRoutes = new Set([
  "/",
  "/services",
  ...services.map((service) => `/services/${service.slug}`),
  ...platforms.map((platform) => `/platforms/${platform.slug}`),
  "/about",
  "/contact",
  "/creators",
  "/press",
  "/work",
  ...publishedCaseStudies.map((caseStudy) => `/work/${caseStudy.slug}`),
  "/insights",
  ...publishedArticles.map((article) => `/insights/${article.slug}`),
  "/news",
]);

function trackBrowserErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  return errors;
}

async function expectNoUnapprovedMedia(page: Page) {
  expect(
    await page.locator("main img, main video, main iframe, main canvas").count(),
  ).toBe(0);
  expect(
    await page.getByRole("button", { name: /play|watch/i }).count(),
  ).toBe(0);
  expect(
    await page.locator("form, input, textarea, select").count(),
  ).toBe(0);
}

async function expectInternalLinks(page: Page) {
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
      const route = target.split("#")[0].split("?")[0];
      expect(
        builtRoutes.has(route),
        `Link points to an unbuilt route: ${target}`,
      ).toBe(true);
    }
  }
}

async function expectHonestPage(page: Page, href: string, title: string) {
  const response = await page.goto(href, { waitUntil: "domcontentloaded" });
  expect(response?.status(), `${href} status`).toBe(200);
  await expect(page, `${href} title`).toHaveTitle(`${title} | 101 Social`);
  const robots = page.locator('meta[name="robots"]').first();
  await expect(robots, `${href} noindex`).toHaveAttribute("content", /noindex/);
  await expect(robots, `${href} nofollow`).toHaveAttribute("content", /nofollow/);
  await expect(page.locator("h1"), `${href} h1 count`).toHaveCount(1);
  await expect(page.locator("h1"), `${href} h1 visible`).toBeVisible();
  await expectNoUnapprovedMedia(page);
  await expect(page.locator("main time")).toHaveCount(0);
  const bodyText = (await page.locator("main").textContent()) ?? "";
  expect(bodyText).not.toMatch(/101digital|hireinfluence/i);
  await expectInternalLinks(page);
}

async function expectPlaceholderFigures(
  page: Page,
  placeholders: MediaPlaceholder[],
) {
  const figures = page.locator("main figure");
  await expect(figures).toHaveCount(placeholders.length);
  const slots = await figures.evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute("data-media-slot")),
  );
  expect(slots).toEqual(placeholders.map((placeholder) => placeholder.slot));

  for (let index = 0; index < placeholders.length; index += 1) {
    const figure = figures.nth(index);
    await expect(figure).toContainText("Media pending");
    await expect(figure).toContainText(placeholders[index].label);
    await expect(figure.locator("figcaption")).not.toBeEmpty();
  }
}

test.describe("Phase 5 content model", () => {
  test("work and insight collections gate drafts, verified proof and media slots", () => {
    expect(caseStudies).toHaveLength(4);
    expect(publishedCaseStudies).toHaveLength(3);
    expect(publishedCaseStudies.map((caseStudy) => caseStudy.slug)).toEqual([
      "product-storytelling",
      "launch-moments",
      "always-on-series",
    ]);
    expect(workCategories).toEqual([
      "Creator-led content",
      "Multi-creator campaign",
      "Ambassador program",
    ]);
    expect(workCategories).not.toContain("Draft-only category");
    expect(workCategories).toHaveLength(
      new Set(caseStudies.filter((item) => item.status === "published").map((item) => item.category)).size,
    );
    expect(workCategories).toHaveLength(
      new Set(publishedCaseStudies.map((item) => item.category)).size,
    );

    const draftCase = caseStudies.find(
      (caseStudy) => caseStudy.slug === "unpublished-preview-example",
    );
    expect(draftCase?.status).toBe("draft");
    expect(draftCase?.category).toBe("Draft-only category");
    expect(getPublishedCaseStudy("unpublished-preview-example")).toBeUndefined();
    expect(isPublishableCaseStudy(draftCase as CaseStudy)).toBe(false);

    for (const caseStudy of publishedCaseStudies) {
      expect(caseStudy.type).toBe("illustrative");
      expect(caseStudy.client).toBeUndefined();
      expect(caseStudy.metrics).toBeUndefined();
      expect(caseStudy.summary.length).toBeGreaterThan(60);
      expect(caseStudy.objective.length).toBeGreaterThan(60);
      expect(caseStudy.approach.length).toBeGreaterThan(60);
      expect(caseStudy.execution.length).toBeGreaterThanOrEqual(4);
      expect(caseStudy.deliverables.length).toBeGreaterThanOrEqual(3);
      expect(caseStudy.galleryMedia).toHaveLength(2);
      expect(caseStudy.videoMedia?.art).toBe("reel");
      expect(caseStudy.heroMedia.ratio).not.toBe("square");
      expect(getRelatedCaseStudies(caseStudy)).toHaveLength(2);
      for (const slug of caseStudy.relatedSlugs ?? []) {
        expect(slug).not.toBe(caseStudy.slug);
        expect(getPublishedCaseStudy(slug)).toBeTruthy();
      }

      const placeholders = [
        caseStudy.heroMedia,
        ...caseStudy.galleryMedia,
        ...(caseStudy.videoMedia ? [caseStudy.videoMedia] : []),
      ];
      for (const placeholder of placeholders) {
        const slotId = placeholder.slot.split(" · ")[0];
        expect(manifestStatus.get(slotId), `slot ${slotId}`).toBe(
          "pending_approval",
        );
      }
    }

    expect(new Set(publishedCaseStudies.map((item) => item.heroMedia.slot)).size).toBe(3);

    const verifiedBase = {
      slug: "synthetic-verified",
      title: "Synthetic verified case",
      category: "Test category",
      status: "published" as const,
      summary: "Synthetic summary for proof gating checks only.",
      objective: "Synthetic objective for proof gating checks only.",
      approach: "Synthetic approach for proof gating checks only.",
      execution: ["Synthetic step"],
      deliverables: ["Synthetic deliverable"],
      heroMedia: publishedCaseStudies[0].heroMedia,
      galleryMedia: [],
      relatedSlugs: [],
    };
    const validVerified: CaseStudy = {
      ...verifiedBase,
      type: "verified",
      client: "Approved client",
      metrics: [
        {
          label: "Synthetic metric",
          value: "00",
          scope: "Synthetic scope",
          period: "Synthetic period",
          evidenceRef: "Synthetic evidence reference",
        },
      ],
    };
    expect(isPublishableCaseStudy(validVerified)).toBe(true);
    expect(
      isPublishableCaseStudy({ ...validVerified, client: "   " }),
    ).toBe(false);
    expect(
      isPublishableCaseStudy({ ...validVerified, metrics: [] }),
    ).toBe(false);
    expect(
      isPublishableCaseStudy({
        ...validVerified,
        metrics: [{ ...validVerified.metrics[0], evidenceRef: " " }],
      }),
    ).toBe(false);
    expect(
      isPublishableCaseStudy({ ...validVerified, status: "draft" }),
    ).toBe(false);
    expect(
      isPublishableCaseStudy({
        ...publishedCaseStudies[0],
        client: "Should never render",
      } as unknown as CaseStudy),
    ).toBe(false);
    expect(
      isPublishableCaseStudy({
        ...publishedCaseStudies[0],
        metrics: validVerified.metrics,
      } as unknown as CaseStudy),
    ).toBe(false);

    expect(articles).toHaveLength(4);
    expect(publishedArticles).toHaveLength(3);
    expect(publishedArticles.map((article) => article.slug)).toEqual([
      "briefs-that-leave-room",
      "creator-fit-beyond-reach",
      "measurement-after-the-scroll",
    ]);
    expect(insightCategories).toEqual([
      "Strategy & briefs",
      "Creator partnerships",
      "Measurement",
    ]);
    expect(insightCategories).not.toContain("Draft-only category");
    expect(getPublishedArticle("unpublished-article-example")).toBeUndefined();

    const draftArticle = articles.find(
      (article) => article.slug === "unpublished-article-example",
    );
    expect(draftArticle?.status).toBe("draft");
    expect(isPublishableArticle(draftArticle as Article)).toBe(false);

    for (const article of publishedArticles) {
      expect(article.author).toBeUndefined();
      expect(article.publishedAt).toBeUndefined();
      expect(article.summary.length).toBeGreaterThan(60);
      expect(article.keyPoints.length).toBeGreaterThanOrEqual(3);
      expect(article.sections.length).toBeGreaterThanOrEqual(4);
      expect(article.cover.slot.startsWith("insight-cover")).toBe(true);
      expect(manifestStatus.get("insight-cover")).toBe("pending_approval");
      expect(getRelatedArticles(article)).toHaveLength(2);
      for (const section of article.sections) {
        expect(section.heading.length).toBeGreaterThan(8);
        expect(section.paragraphs.length).toBeGreaterThan(0);
      }
    }

    const validArticle: Article = {
      ...publishedArticles[0],
      slug: "synthetic-article",
    };
    expect(isPublishableArticle(validArticle)).toBe(true);
    expect(isPublishableArticle({ ...validArticle, sections: [] })).toBe(false);
    expect(isPublishableArticle({ ...validArticle, summary: " " })).toBe(false);
    expect(isPublishableArticle({ ...validArticle, status: "draft" })).toBe(
      false,
    );

    expect(newsUpdates).toEqual([]);
    expect(publishedNewsUpdates).toEqual([]);
    expect(newsPage.emptyTitle).toMatch(/no news updates/i);

    expect(
      resolveActiveCategory(undefined, workCategories),
    ).toBeNull();
    expect(resolveActiveCategory("Creator-led content", workCategories)).toBe(
      "Creator-led content",
    );
    expect(
      resolveActiveCategory(
        ["Strategy & briefs", "Measurement"],
        insightCategories,
      ),
    ).toBe("Strategy & briefs");
    expect(
      resolveActiveCategory("Draft-only category", workCategories),
    ).toBeNull();
    expect(resolveActiveCategory("creator-led content", workCategories)).toBeNull();
    expect(resolveActiveCategory("nonsense", workCategories)).toBeNull();

    expect(countItemsByCategory(publishedCaseStudies, workCategories)).toEqual({
      "Creator-led content": 1,
      "Multi-creator campaign": 1,
      "Ambassador program": 1,
    });
    expect(
      countItemsByCategory(publishedArticles, insightCategories),
    ).toEqual({
      "Strategy & briefs": 1,
      "Creator partnerships": 1,
      Measurement: 1,
    });

    const copy = JSON.stringify({
      workPage,
      caseStudies,
      insightsPage,
      articles,
      newsPage,
      newsUpdates,
    });
    expect(copy).not.toMatch(/101digital|hireinfluence/i);
    expect(copy).not.toMatch(/https?:\/\//i);
  });
});

test.describe("Phase 5 Work archive and case-study detail", () => {
  test("Work archive lists only published illustrative concepts with derived filters", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const errors = trackBrowserErrors(page);

    await expectHonestPage(page, "/work", "Work");
    await expect(
      page.getByRole("heading", { level: 1, name: "Work", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByText(workPage.previewLabel, { exact: true }),
    ).toBeVisible();
    await expect(page.getByTestId("work-count")).toHaveText("03");

    const cards = page.getByTestId("work-card");
    await expect(cards).toHaveCount(publishedCaseStudies.length);
    expect(
      await cards.evaluateAll((nodes) =>
        nodes.map((node) => node.getAttribute("data-work-slug")),
      ),
    ).toEqual(publishedCaseStudies.map((caseStudy) => caseStudy.slug));
    expect(
      await cards.evaluateAll((nodes) =>
        nodes.map((node) => node.getAttribute("data-work-type")),
      ),
    ).toEqual(publishedCaseStudies.map(() => "illustrative"));
    await expect(
      page.getByText("Illustrative concept", { exact: true }),
    ).toHaveCount(publishedCaseStudies.length);
    await expect(
      page.getByTestId("work-grid").getByText("Client case study", { exact: false }),
    ).toHaveCount(0);

    const bodyText = (await page.locator("main").textContent()) ?? "";
    expect(bodyText).not.toContain("Draft-only category");
    expect(bodyText).not.toContain("unpublished-preview-example");
    expect(bodyText).not.toContain("unpublished draft");

    const filter = page.getByTestId("category-filter");
    expect(
      await filter
        .locator("a[data-category]")
        .evaluateAll((links) =>
          links.map((link) => link.getAttribute("data-category")),
        ),
    ).toEqual(["All", ...workCategories]);
    await expect(filter.locator('a[data-category="All"]')).toHaveAttribute(
      "aria-current",
      "true",
    );
    await expect(filter.locator('a[data-category="All"]')).toHaveAttribute(
      "href",
      "/work",
    );
    await expect(
      filter.locator('a[data-category="Creator-led content"]'),
    ).toHaveAttribute(
      "href",
      "/work?category=Creator-led%20content",
    );

    const placeholders = publishedCaseStudies.map(
      (caseStudy) => caseStudy.heroMedia,
    );
    await expectPlaceholderFigures(page, placeholders);
    await expect(page.getByTestId("work-results-count")).toHaveText(
      "Showing 3 of 3 concepts",
    );

    await page.goto("/work?category=Creator-led%20content", {
      waitUntil: "domcontentloaded",
    });
    await expect(page.getByTestId("work-card")).toHaveCount(1);
    await expect(page.getByTestId("work-card")).toHaveAttribute(
      "data-work-slug",
      "product-storytelling",
    );
    await expect(page.getByTestId("work-results-count")).toHaveText(
      "Showing 1 of 3 concepts",
    );
    await expect(
      page
        .getByTestId("category-filter")
        .locator('a[data-category="Creator-led content"]'),
    ).toHaveAttribute("aria-current", "true");
    await expectInternalLinks(page);

    await page.goto(
      "/work?category=Creator-led%20content&category=Ambassador%20program",
      { waitUntil: "domcontentloaded" },
    );
    await expect(page.getByTestId("work-card")).toHaveCount(1);
    await expect(page.getByTestId("work-card")).toHaveAttribute(
      "data-work-slug",
      "product-storytelling",
    );

    for (const invalid of [
      "Draft-only category",
      "Not a real category",
      "creator-led content",
    ]) {
      await page.goto(`/work?category=${encodeURIComponent(invalid)}`, {
        waitUntil: "domcontentloaded",
      });
      await expect(page.getByTestId("work-card")).toHaveCount(3);
      await expect(page.getByTestId("work-results-count")).toHaveText(
        "Showing 3 of 3 concepts",
      );
      await expect(
        page
          .getByTestId("category-filter")
          .locator('a[data-category="All"]'),
      ).toHaveAttribute("aria-current", "true");
      await expect(
        page.getByTestId("category-filter").locator("a[data-category]"),
      ).toHaveCount(4);
      expect(
        (await page.locator("main").textContent()) ?? "",
      ).not.toContain("Draft-only category");
    }

    expect(errors).toEqual([]);
  });

  test("case-study detail renders illustrative sections, placeholders, related concepts and no metrics", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    const errors = trackBrowserErrors(page);

    for (const caseStudy of publishedCaseStudies) {
      const href = `/work/${caseStudy.slug}`;
      await expectHonestPage(page, href, caseStudy.title);
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: caseStudy.title,
          exact: true,
        }),
      ).toBeVisible();
      await expect(
        page.getByText(workPage.detail.previewLabel, { exact: true }),
      ).toBeVisible();

      const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
      await expect(breadcrumb.getByRole("link", { name: "Home" })).toHaveAttribute(
        "href",
        "/",
      );
      await expect(
        breadcrumb.getByRole("link", { name: "Work" }),
      ).toHaveAttribute("href", "/work");
      await expect(breadcrumb.locator('[aria-current="page"]')).toHaveText(
        caseStudy.title,
      );

      const disclaimer = page.getByTestId("illustrative-disclaimer");
      await expect(disclaimer).toBeVisible();
      await expect(disclaimer).toHaveText(workPage.detail.illustrativeNote);
      await expect(page.getByTestId("client-line")).toHaveCount(0);
      await expect(page.getByTestId("case-metrics")).toHaveCount(0);
      await expect(page.locator("main blockquote")).toHaveCount(0);

      const related = getRelatedCaseStudies(caseStudy);
      const placeholders = [
        caseStudy.heroMedia,
        ...caseStudy.galleryMedia,
        ...(caseStudy.videoMedia ? [caseStudy.videoMedia] : []),
        ...related.map((item) => item.heroMedia),
      ];
      await expectPlaceholderFigures(page, placeholders);
      await expect(
        page.locator('main figure[data-media-slot="work-detail-video · 16:9"]'),
      ).toHaveAttribute("data-art", "reel");
      await expect(
        page.getByTestId("gallery-slots").locator("figure"),
      ).toHaveCount(caseStudy.galleryMedia.length);

      await expect(page.getByTestId("case-objective")).toContainText(
        caseStudy.objective,
      );
      await expect(page.getByTestId("case-approach")).toContainText(
        caseStudy.approach,
      );
      const execution = page.getByTestId("execution-list").locator("li");
      await expect(execution).toHaveCount(caseStudy.execution.length);
      await expect(execution.first()).toContainText(caseStudy.execution[0]);
      const deliverables = page.getByTestId("deliverable-list").locator("li");
      await expect(deliverables).toHaveCount(caseStudy.deliverables.length);
      await expect(deliverables.first()).toContainText(
        caseStudy.deliverables[0],
      );

      const relatedCards = page.getByTestId("related-work").getByTestId("work-card");
      await expect(relatedCards).toHaveCount(related.length);
      expect(
        await relatedCards.evaluateAll((nodes) =>
          nodes.map((node) => node.getAttribute("data-work-slug")),
        ),
      ).toEqual(related.map((item) => item.slug));
      for (const item of related) {
        await expect(
          page.getByRole("heading", {
            level: 3,
            name: item.title,
            exact: true,
          }),
        ).toBeVisible();
      }

      const closing = page.locator('[data-section="closing-cta"]');
      await expect(
        closing.getByRole("link", { name: "Start a campaign" }),
      ).toHaveAttribute("href", "/contact");
      await expect(
        closing.getByRole("link", { name: "Explore services" }),
      ).toHaveAttribute("href", "/services");

      const mainText = (await page.locator("main").textContent()) ?? "";
      expect(mainText).not.toContain("Draft-only category");
      expect(mainText).not.toMatch(/client:\s/i);
    }

    expect(errors).toEqual([]);
  });

  test("unpublished and unknown work detail slugs return real 404 responses", async ({
    page,
  }) => {
    for (const href of [
      "/work/unpublished-preview-example",
      "/work/not-a-real-concept",
    ]) {
      const response = await page.goto(href);
      expect(response?.status(), href).toBe(404);
      await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute(
        "content",
        /noindex/,
      );
      await expect(page.getByRole("heading", { level: 1 })).toContainText(
        /isn't part of the plan/i,
      );
      const bodyText = (await page.locator("body").textContent()) ?? "";
      expect(bodyText).not.toContain("Unpublished draft");
      expect(bodyText).not.toContain("unpublished-preview-example");
    }
  });
});

test.describe("Phase 5 Insights index, article detail and News", () => {
  test("Insights index lists only published articles with honest unset metadata and a news cross-link", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const errors = trackBrowserErrors(page);

    await expectHonestPage(page, "/insights", "Insights");
    await expect(
      page.getByRole("heading", { level: 1, name: "Insights", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByText(insightsPage.previewLabel, { exact: true }),
    ).toBeVisible();
    await expect(page.getByTestId("insights-count")).toHaveText("03");

    const cards = page.getByTestId("article-card");
    await expect(cards).toHaveCount(publishedArticles.length);
    expect(
      await cards.evaluateAll((nodes) =>
        nodes.map((node) => node.getAttribute("data-article-slug")),
      ),
    ).toEqual(publishedArticles.map((article) => article.slug));
    await expect(
      page.getByText("Original article", { exact: true }),
    ).toHaveCount(publishedArticles.length);
    await expect(
      page.getByText(insightsPage.metaNote, { exact: true }),
    ).toHaveCount(publishedArticles.length);
    await expect(page.locator("main time")).toHaveCount(0);

    const bodyText = (await page.locator("main").textContent()) ?? "";
    expect(bodyText).not.toContain("Draft-only category");
    expect(bodyText).not.toContain("Unpublished draft");

    const filter = page.getByTestId("category-filter");
    expect(
      await filter
        .locator("a[data-category]")
        .evaluateAll((links) =>
          links.map((link) => link.getAttribute("data-category")),
        ),
    ).toEqual(["All", ...insightCategories]);
    await expect(filter.locator('a[data-category="All"]')).toHaveAttribute(
      "aria-current",
      "true",
    );
    await expect(
      filter.locator('a[data-category="Strategy & briefs"]'),
    ).toHaveAttribute(
      "href",
      "/insights?category=Strategy%20%26%20briefs",
    );

    await expectPlaceholderFigures(
      page,
      publishedArticles.map((article) => article.cover),
    );

    const crossLink = page.getByTestId("news-crosslink");
    await expect(crossLink).toBeVisible();
    await expect(
      crossLink.getByRole("link", { name: insightsPage.newsCtaLabel }),
    ).toHaveAttribute("href", "/news");
    await expect(
      page.locator('header a[href="/news"], footer a[href="/news"]'),
    ).toHaveCount(0);

    await page.goto("/insights?category=Strategy%20%26%20briefs", {
      waitUntil: "domcontentloaded",
    });
    await expect(page.getByTestId("article-card")).toHaveCount(1);
    await expect(page.getByTestId("article-card")).toHaveAttribute(
      "data-article-slug",
      "briefs-that-leave-room",
    );
    await expect(page.getByTestId("insights-results-count")).toHaveText(
      "Showing 1 of 3 articles",
    );
    await expect(
      page
        .getByTestId("category-filter")
        .locator('a[data-category="Strategy & briefs"]'),
    ).toHaveAttribute("aria-current", "true");
    await expectInternalLinks(page);

    for (const invalid of ["Draft-only category", "nonsense", "measurement"]) {
      await page.goto(`/insights?category=${encodeURIComponent(invalid)}`, {
        waitUntil: "domcontentloaded",
      });
      await expect(page.getByTestId("article-card")).toHaveCount(3);
      await expect(page.getByTestId("insights-results-count")).toHaveText(
        "Showing 3 of 3 articles",
      );
      await expect(
        page
          .getByTestId("category-filter")
          .locator('a[data-category="All"]'),
      ).toHaveAttribute("aria-current", "true");
      await expect(
        page.getByTestId("category-filter").locator("a[data-category]"),
      ).toHaveCount(4);
      expect(
        (await page.locator("main").textContent()) ?? "",
      ).not.toContain("Draft-only category");
    }

    expect(errors).toEqual([]);
  });

  test("article detail renders original sections, key points, placeholder cover and related articles", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    const errors = trackBrowserErrors(page);

    for (const article of publishedArticles) {
      const href = `/insights/${article.slug}`;
      await expectHonestPage(page, href, article.title);
      await expect(
        page.getByRole("heading", {
          level: 1,
          name: article.title,
          exact: true,
        }),
      ).toBeVisible();
      await expect(
        page.getByText(insightsPage.detail.previewLabel, { exact: true }),
      ).toBeVisible();

      const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
      await expect(breadcrumb.getByRole("link", { name: "Home" })).toHaveAttribute(
        "href",
        "/",
      );
      await expect(
        breadcrumb.getByRole("link", { name: "Insights" }),
      ).toHaveAttribute("href", "/insights");
      await expect(breadcrumb.locator('[aria-current="page"]')).toHaveText(
        article.title,
      );

      const related = getRelatedArticles(article);
      await expectPlaceholderFigures(page, [
        article.cover,
        ...related.map((item) => item.cover),
      ]);
      await expect(
        page.getByRole("heading", {
          level: 2,
          name: insightsPage.detail.inShortTitle,
          exact: true,
        }),
      ).toBeVisible();
      const keyPoints = page.getByTestId("article-key-points").locator("li");
      await expect(keyPoints).toHaveCount(article.keyPoints.length);
      await expect(keyPoints.first()).toContainText(article.keyPoints[0]);

      const sections = page.getByTestId("article-section");
      await expect(sections).toHaveCount(article.sections.length);
      for (let index = 0; index < article.sections.length; index += 1) {
        const section = article.sections[index];
        const block = sections.nth(index);
        await expect(
          block.getByRole("heading", {
            level: 2,
            name: section.heading,
            exact: true,
          }),
        ).toBeVisible();
        await expect(block).toContainText(section.paragraphs[0]);
        if (section.bullets) {
          await expect(block.locator("li")).toHaveCount(section.bullets.length);
        }
      }

      const draftNote = page.getByTestId("draft-note");
      await expect(draftNote).toHaveText(insightsPage.detail.draftNote);
      await expect(page.getByText(insightsPage.metaNote, { exact: true })).toHaveCount(
        1 + getRelatedArticles(article).length,
      );

      const relatedCards = page
        .getByTestId("related-articles")
        .getByTestId("article-card");
      await expect(relatedCards).toHaveCount(related.length);
      expect(
        await relatedCards.evaluateAll((nodes) =>
          nodes.map((node) => node.getAttribute("data-article-slug")),
        ),
      ).toEqual(related.map((item) => item.slug));
      for (const item of related) {
        await expect(
          page.getByRole("heading", {
            level: 3,
            name: item.title,
            exact: true,
          }),
        ).toBeVisible();
      }

      const closing = page.locator('[data-section="closing-cta"]');
      await expect(
        closing.getByRole("link", { name: "Start a campaign" }),
      ).toHaveAttribute("href", "/contact");
      await expect(
        closing.getByRole("link", { name: "Explore the work" }),
      ).toHaveAttribute("href", "/work");

      const mainText = (await page.locator("main").textContent()) ?? "";
      expect(mainText).not.toContain("Draft-only category");
      expect(mainText).not.toContain("Unpublished draft");
      expect(mainText).not.toMatch(/published on|author:/i);
    }

    expect(errors).toEqual([]);
  });

  test("unpublished and unknown article slugs return real 404 responses", async ({
    page,
  }) => {
    for (const href of [
      "/insights/unpublished-article-example",
      "/insights/not-a-real-article",
    ]) {
      const response = await page.goto(href);
      expect(response?.status(), href).toBe(404);
      await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute(
        "content",
        /noindex/,
      );
      await expect(page.getByRole("heading", { level: 1 })).toContainText(
        /isn't part of the plan/i,
      );
      const bodyText = (await page.locator("body").textContent()) ?? "";
      expect(bodyText).not.toContain("Unpublished draft");
      expect(bodyText).not.toContain("unpublished-article-example");
    }
  });

  test("News shows a meaningful empty state, no invented updates and stays out of navigation", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const errors = trackBrowserErrors(page);

    await expectHonestPage(page, "/news", "News");
    await expect(
      page.getByRole("heading", { level: 1, name: "News", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByText(newsPage.previewLabel, { exact: true }),
    ).toBeVisible();
    await expect(page.getByTestId("news-count")).toHaveText("00");
    await expect(page.getByTestId("news-update")).toHaveCount(0);
    await expect(page.getByTestId("news-updates")).toHaveCount(0);

    const empty = page.getByTestId("news-empty");
    await expect(empty).toBeVisible();
    await expect(empty).toContainText(newsPage.emptyTitle);
    await expect(empty).toContainText(newsPage.emptyText);
    await expect(empty).toContainText(newsPage.emptyNote);
    await expect(
      empty.getByRole("link", { name: "Read draft insights" }),
    ).toHaveAttribute("href", "/insights");
    await expect(
      empty.getByRole("link", { name: "Press & media" }),
    ).toHaveAttribute("href", "/press");
    await expect(
      page.locator('header a[href="/news"], footer a[href="/news"]'),
    ).toHaveCount(0);

    const closing = page.locator('[data-section="closing-cta"]');
    await expect(
      closing.getByRole("link", { name: "Start a campaign" }),
    ).toHaveAttribute("href", "/contact");
    await expect(
      closing.getByRole("link", { name: "Press & media" }),
    ).toHaveAttribute("href", "/press");

    const bodyText = (await page.locator("main").textContent()) ?? "";
    expect(bodyText).not.toMatch(/announces|partnership with|launches today/i);
    expect(errors).toEqual([]);
  });

  test("filters and empty states remain meaningful without JavaScript", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      baseURL: test.info().project.use.baseURL ?? "http://127.0.0.1:3100",
      javaScriptEnabled: false,
    });
    const page = await context.newPage();

    await page.goto("/work?category=Ambassador%20program");
    await expect(page.getByTestId("work-card")).toHaveCount(1);
    await expect(page.getByTestId("work-card")).toHaveAttribute(
      "data-work-slug",
      "always-on-series",
    );
    await expect(
      page.getByTestId("category-filter").locator('a[data-category="All"]'),
    ).toHaveAttribute("href", "/work");

    await page.goto("/insights?category=Measurement");
    await expect(page.getByTestId("article-card")).toHaveCount(1);
    await expect(page.getByTestId("article-card")).toHaveAttribute(
      "data-article-slug",
      "measurement-after-the-scroll",
    );
    await expect(
      page.getByTestId("news-crosslink").getByRole("link", {
        name: insightsPage.newsCtaLabel,
      }),
    ).toHaveAttribute("href", "/news");

    await page.goto("/news");
    await expect(page.getByTestId("news-empty")).toBeVisible();
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: newsPage.emptyTitle,
        exact: true,
      }),
    ).toBeVisible();

    await context.close();
  });

  test("Phase 5 routes stay within the viewport from 320px to 1920px", async ({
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

    for (const route of [
      "/work",
      "/work/product-storytelling",
      "/insights",
      "/insights/briefs-that-leave-room",
      "/news",
    ]) {
      for (const width of [320, 768]) {
        await expectNoOverflow(route, width);
      }
    }

    for (const route of [
      "/work",
      "/insights",
      "/news",
      "/work/launch-moments",
      "/insights/measurement-after-the-scroll",
    ]) {
      for (const width of [390, 1024, 1440, 1920]) {
        await expectNoOverflow(route, width);
      }
    }
  });
});
