import { expect, test } from "@playwright/test";
import { allNavigationHrefs } from "../src/config/navigation";
import { routePreviews } from "../src/config/route-previews";

test.describe("Phase 2 holding pages and 404", () => {
  test("navigation config covers exactly the style frame and 18 reserved routes", () => {
    const expected = ["/", ...Object.keys(routePreviews)].sort();
    expect([...allNavigationHrefs].sort()).toEqual(expected);
    expect(Object.keys(routePreviews)).toHaveLength(18);
    for (const preview of Object.values(routePreviews)) {
      expect(preview.path).toBeTruthy();
      expect(preview.title).toBeTruthy();
      expect(preview.summary).toBeTruthy();
      expect(preview.planned).toBeTruthy();
    }
  });

  test("every linked route returns 200 with noindex, one visible h1 and no forms", async ({
    page,
  }) => {
    test.setTimeout(120_000);
    const browserErrors: string[] = [];
    const externalRequests: string[] = [];
    const origin = new URL(
      test.info().project.use.baseURL ?? "http://127.0.0.1:3100",
    ).origin;

    page.on("pageerror", (error) => browserErrors.push(error.message));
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
      await expect(page.locator("h1"), `${href} h1 count`).toHaveCount(1);
      await expect(page.locator("h1")).toBeVisible();
      expect(
        await page.locator("form, input, textarea, select").count(),
        `${href} form controls`,
      ).toBe(0);

      if (href !== "/") {
        await expect(page.getByText("Holding page · Phase 2")).toBeVisible();
        await expect(
          page.getByRole("link", { name: "Back to the style frame" }),
        ).toHaveAttribute("href", "/");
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

  test("holding page explains its status and links back to the style frame", async ({
    page,
  }) => {
    await page.goto("/services/process");
    await expect(page).toHaveTitle(/Our process \| 101 Social/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Our process" }),
    ).toBeVisible();
    await expect(page.getByText("Holding page · Phase 2")).toBeVisible();
    await expect(
      page.getByText(routePreviews["/services/process"].summary),
    ).toBeVisible();
    await expect(
      page.getByText(routePreviews["/services/process"].planned),
    ).toBeVisible();
    await expect(page.getByText("Reserved · noindex")).toBeVisible();

    const backLink = page.getByRole("link", {
      name: "Back to the style frame",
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
      await expect(page.getByText("Holding page · Phase 2")).toBeVisible();
      await expect(
        page.getByText("Not built — nothing is collected"),
      ).toBeVisible();
      expect(await page.locator("form").count()).toBe(0);
      expect(await page.locator("input, textarea, select").count()).toBe(0);
    }
  });

  test("holding pages do not overflow at 320px or 768px", async ({ page }) => {
    for (const path of [
      "/services/process",
      "/contact",
      "/platforms/instagram",
      "/work",
    ]) {
      for (const width of [320, 768]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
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
    const response = await page.goto("/phase-2-unknown-route");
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
      page.getByText(/style frame and its holding pages are the only routes/i),
    ).toBeVisible();

    const backLink = page.getByRole("link", {
      name: "Back to the style frame",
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
