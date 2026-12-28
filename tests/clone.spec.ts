import fs from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";

const MIRROR_ROOT = path.join(process.cwd(), "src", "mirror-pages");

function mirroredRoutes(): string[] {
  const routes: string[] = [];

  function walk(directory: string) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.name === "index.html") {
        const relative = path
          .relative(MIRROR_ROOT, path.dirname(fullPath))
          .split(path.sep)
          .join("/");
        routes.push(relative ? `/${relative}/` : "/");
      }
    }
  }

  walk(MIRROR_ROOT);
  return routes.sort();
}

async function acceptCookies(page: Page) {
  const accept = page.locator(".cky-btn-accept").first();
  if (await accept.isVisible().catch(() => false)) {
    await accept.click();
    await expect(page.locator(".cky-consent-container")).toBeHidden();
  }
}

test.describe("HireInfluence visual clone", () => {
  test("every captured route is served locally by the App Router mirror", async ({
    request,
  }) => {
    const allRoutes = mirroredRoutes();
    expect(allRoutes.length).toBe(275);
    expect(allRoutes).toContain("/");
    expect(allRoutes).toContain("/services/");
    expect(allRoutes).toContain("/work/mtv/");

    const queue = [...allRoutes];
    const failures: string[] = [];
    const workers = Array.from({ length: 8 }, async () => {
      while (queue.length) {
        const route = queue.shift();
        if (!route) break;
        const response = await request.get(route);
        const body = await response.text();
        if (
          response.status() !== 200 ||
          !/<main[\s>]/i.test(body) ||
          body.includes("This page has not been captured")
        ) {
          failures.push(`${route} -> ${response.status()}`);
        }
      }
    });

    await Promise.all(workers);
    expect(failures, `Routes failing locally: ${failures.join(", ")}`).toEqual(
      [],
    );
  });

  test("homepage matches the reference hero, sections, fonts and local media", async ({
    page,
  }) => {
    const origin = new URL(
      test.info().project.use.baseURL ?? "http://127.0.0.1:3100",
    ).origin;
    const consoleErrors: string[] = [];
    const failedResponses: string[] = [];
    const externalRequests: string[] = [];

    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });
    page.on("pageerror", (error) => consoleErrors.push(error.message));
    page.on("response", (response) => {
      if (response.status() >= 400) {
        failedResponses.push(`${response.status()} ${response.url()}`);
      }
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

    const response = await page.goto("/", { waitUntil: "load" });
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(
      "Award-Winning Influencer Marketing Agency | HireInfluence",
    );

    await expect(page.locator('meta[name="viewport"]')).toHaveAttribute(
      "content",
      /width=device-width/,
    );
    await expect(page.locator("header .logo a")).toBeVisible();
    await expect(page.locator(".hz .hero")).toContainText(
      /Influencer marketing agency for Fortune 1000 brands/i,
    );
    await expect(page.locator(".hz")).toContainText(
      /WE DON’T CHASE\s+TRENDS\.\s+WE DEFINE THEM\./i,
    );

    for (const selector of [
      "header",
      "main section.hz",
      "section.hero",
      "section.roll",
      "section.st",
      "section.work#work",
      "section.q",
      "section.how",
      "section.svc",
      "section.aw",
      "footer",
    ]) {
      await expect(page.locator(selector).first(), selector).toBeVisible();
    }

    const heroStyles = await page.evaluate(() => {
      const scope = document.querySelector("#h3");
      const heading = document.querySelector(".hz .tl");
      const body = getComputedStyle(document.body);
      const scopeStyle = scope ? getComputedStyle(scope) : null;
      const headingStyle = heading ? getComputedStyle(heading) : null;
      return {
        bodyBackground: body.backgroundColor,
        scopeBackground: scopeStyle?.backgroundColor,
        headingColor: headingStyle?.color,
        headingFamily: headingStyle?.fontFamily,
        headingSize: headingStyle?.fontSize,
      };
    });
    expect(heroStyles.bodyBackground).toBe("rgb(0, 0, 0)");
    expect(heroStyles.scopeBackground).toBe("rgb(10, 10, 10)");
    expect(heroStyles.headingColor).toBe("rgb(185, 182, 175)");
    expect(heroStyles.headingFamily).toContain("Inter");
    expect(parseFloat(heroStyles.headingSize ?? "0")).toBe(11);

    // Scroll through the full page once so lazy images and reveal observers run.
    const pageHeight = await page.evaluate(
      () => document.documentElement.scrollHeight,
    );
    expect(pageHeight).toBeGreaterThan(10000);
    for (let y = 0; y <= pageHeight; y += 700) {
      await page.evaluate((offset) => window.scrollTo(0, offset), y);
      await page.waitForTimeout(80);
    }
    await page.waitForTimeout(800);

    // The work-preview stack is intentionally hidden until hover and is excluded
    // from the visible-image check (its files are covered by the route smoke test).
    const brokenImages = await page.locator("img").evaluateAll((images) =>
      images
        .filter((image) => {
          const img = image as HTMLImageElement;
          if (img.closest('[aria-hidden="true"]')) return false;
          if (!img.getAttribute("src")) return false;
          return !img.complete || img.naturalWidth === 0;
        })
        .map((image) => (image as HTMLImageElement).src),
    );
    expect(brokenImages).toEqual([]);
    expect(failedResponses).toEqual([]);
    expect(consoleErrors).toEqual([]);
    expect(externalRequests).toEqual([]);

    const html = await page.content();
    expect(html).not.toContain("googletagmanager.com");
    expect(html).not.toContain("googlesyndication.com");
    expect(html).not.toContain("clarity.ms");
  });

  test("key pages render their captured titles, headlines and layouts", async ({
    page,
  }) => {
    const expectations: Array<{
      route: string;
      title: string;
      heading: RegExp;
    }> = [
      {
        route: "/services/",
        title: "Influencer Marketing Services, Fully Managed | HireInfluence",
        heading: /Influencer marketing services for enterprise brands/i,
      },
      {
        route: "/about/",
        title: "About - HireInfluence",
        heading: /Commitment\s*TO THE CRAFT/i,
      },
      {
        route: "/work/",
        title: "Work - HireInfluence.com",
        heading: /LEVERAGING CREATIVE STRATEGIES/i,
      },
      {
        route: "/work/mtv/",
        title: "MTV - HireInfluence",
        heading: /MTV’s Capsule Collection at Walmart/i,
      },
      {
        route: "/contact/",
        title:
          "Contact HireInfluence | Start an Influencer Campaign Brief",
        heading: /Tell us what\s*you’re launching\./i,
      },
      {
        route: "/blog/",
        title: "Blog - HireInfluence",
        heading: /Influencer marketing\s*blog/i,
      },
      {
        route: "/news/",
        title: "News - HireInfluence",
        heading: /HireInfluence\s*news and awards/i,
      },
      {
        route: "/creators/",
        title: "Creators - HireInfluence",
        heading: /Join Our\s*Creator Network/i,
      },
      {
        route: "/press/",
        title: "Press - HireInfluence",
        heading: /Press and media/i,
      },
      {
        route: "/instagram-influencer-marketing-agency/",
        title:
          "Instagram Influencer Marketing Agency | HireInfluence",
        heading: /Instagram campaigns, built for the feed/i,
      },
      {
        route: "/austin-tx-influencer-marketing-agency/",
        title: "Influencer Marketing Agency Austin, TX | HireInfluence",
        heading: /Influencer Marketing Agency, Austin/i,
      },
      {
        route: "/blog/what-is-tiktok-one-explained-for-brands/",
        title: "What Is TikTok One? Explained for Brands - HireInfluence",
        heading: /What Is TikTok One\? Explained for Brands/i,
      },
      {
        route: "/news/the-ai-powered-creator-economy/",
        title: "The AI-Powered Creator Economy - HireInfluence",
        heading: /The AI-Powered Creator Economy/i,
      },
    ];

    for (const { route, title, heading } of expectations) {
      const response = await page.goto(route, { waitUntil: "load" });
      expect(response?.status(), route).toBe(200);
      await expect(page, route).toHaveTitle(title);
      await expect(page.locator("h1").first(), route).toContainText(heading);
      await expect(page.locator("header .logo a"), route).toBeVisible();
      await expect(page.locator("footer"), route).toBeAttached();
    }

    // Clean URLs and trailing-slash URLs resolve to the same captured page.
    for (const route of ["/services", "/about", "/work/mtv"]) {
      const response = await page.goto(route, { waitUntil: "load" });
      expect(response?.status(), route).toBe(200);
      await expect(page.locator("main")).toBeVisible();
    }
  });

  test("cookie notice, header navigation, hover previews and reel modal work", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "load" });
    await expect(page.locator(".cky-consent-container")).toBeVisible();
    await acceptCookies(page);

    const servicesTrigger = page.locator("header nav li.hi-services > a").first();
    await servicesTrigger.hover();
    const servicesMenu = page.locator(
      "header nav li.hi-services > ul.sub-menu",
    );
    await expect(servicesMenu).toBeVisible();
    await expect(servicesMenu.locator('a[href="/services/campaigns/"]')).toBeVisible();
    await expect(
      servicesMenu.locator('a[href="/instagram-influencer-marketing-agency/"]'),
    ).toBeVisible();

    // Header link navigates to the locally mirrored Work page.
    await page.locator('header nav a[href="/work/"]').first().click();
    await expect(page).toHaveURL(/\/work\/?$/);
    await expect(page).toHaveTitle("Work - HireInfluence.com");

    // Hovering a work row swaps the floating preview image.
    await page.goto("/", { waitUntil: "load" });
    await acceptCookies(page);
    await page.locator("#work").scrollIntoViewIfNeeded();
    await page.waitForTimeout(1400);
    await page.locator("#work .wl li a").nth(1).hover();
    await expect(page.locator("#work .fp2 img.a")).toHaveCount(1);
    await expect(page.locator("#work .fp2 img.a")).toHaveAttribute(
      "src",
      /img-mcdonalds@2x\.webp/,
    );

    // The showreel link opens the captured modal and starts the local video.
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
    await page.locator('a[href="#reel"]').first().click();
    await expect(page.locator("#reel")).toHaveClass(/open/);
    await expect
      .poll(
        async () =>
          page.locator("#reel video").evaluate((video) => {
            const el = video as HTMLVideoElement;
            return { paused: el.paused, src: el.currentSrc || el.src };
          }),
        { timeout: 10_000 },
      )
      .toMatchObject({ paused: false });
    const reelSource = await page
      .locator("#reel video")
      .evaluate((video) => (video as HTMLVideoElement).currentSrc);
    expect(reelSource).toContain("/wp-content/uploads/2022/12/HI-Showreel.mp4");
  });

  test("mobile homepage and drawer match the reference breakpoint", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const response = await page.goto("/", { waitUntil: "load" });
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(
      "Award-Winning Influencer Marketing Agency | HireInfluence",
    );
    await expect(page.locator("header .logo a")).toBeVisible();
    await expect(page.locator(".hz .hero")).toBeVisible();

    const layout = await page.evaluate(() => {
      const headline = document.querySelector(".hz .hero .ln");
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        headlineSize: headline ? parseFloat(getComputedStyle(headline).fontSize) : 0,
        menuTop: document
          .querySelector("header .mobileMenu")
          ?.getBoundingClientRect().top,
      };
    });
    expect(layout.scrollWidth).toBeLessThanOrEqual(layout.innerWidth + 1);
    expect(layout.headlineSize).toBeGreaterThanOrEqual(40);
    expect(layout.menuTop).toBeGreaterThanOrEqual(0);

    await acceptCookies(page);
    await page.locator("header .mobileMenu").click();
    await expect(page.locator("header nav")).toHaveClass(/open/);
    await expect
      .poll(
        async () =>
          page
            .locator("header nav")
            .evaluate((nav) => nav.getBoundingClientRect().height),
        { timeout: 5_000 },
      )
      .toBeGreaterThan(600);

    const servicesToggle = page.locator("header nav li.hi-services .hi-sub-toggle");
    if (await servicesToggle.count()) {
      await servicesToggle.click();
      await expect(page.locator("header nav li.hi-services")).toHaveClass(
        /hi-open/,
      );
    }

    await page.locator("header .mobileMenu").click();
    await expect(page.locator("header nav")).not.toHaveClass(/open/);
  });

  test("reference canonical redirects are preserved", async ({
    page,
    request,
  }) => {
    const industries = await request.get("/industries/", {
      maxRedirects: 0,
    });
    expect(industries.status()).toBe(301);
    expect(industries.headers().location).toBe("/work/");

    const firstAuthorPage = await request.get("/author/chris-jacks/page/1/", {
      maxRedirects: 0,
    });
    expect(firstAuthorPage.status()).toBe(301);
    expect(firstAuthorPage.headers().location).toBe("/author/chris-jacks/");

    await page.goto("/industries/", { waitUntil: "load" });
    await expect(page).toHaveURL(/\/work\/$/);
    await expect(page).toHaveTitle("Work - HireInfluence.com");
  });

  test("reCAPTCHA badge is local, expands on hover and sends no Google requests", async ({
    page,
  }) => {
    const origin = new URL(
      test.info().project.use.baseURL ?? "http://127.0.0.1:3100",
    ).origin;
    const consoleErrors: string[] = [];
    const externalRequests: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });
    page.on("pageerror", (error) => consoleErrors.push(error.message));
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

    const response = await page.goto("/contact/", { waitUntil: "load" });
    expect(response?.status()).toBe(200);
    const badges = page.locator(".grecaptcha-badge");
    await expect(badges).toHaveCount(2);
    const firstBadge = badges.first();
    await expect(firstBadge).toHaveCSS("right", "-186px");
    await expect(firstBadge.locator("img")).toHaveAttribute(
      "src",
      "/wp-content/plugins/gravityforms/images/recaptcha-badge.png",
    );
    await expect
      .poll(() =>
        firstBadge
          .locator("img")
          .evaluate((image) => (image as HTMLImageElement).naturalWidth),
      )
      .toBe(256);
    await expect(page.locator(".ginput_recaptcha.gform-initialized")).toHaveCount(
      2,
    );

    await acceptCookies(page);
    await page.mouse.move(200, 200);
    await expect
      .poll(() =>
        page.evaluate(() =>
          [...document.querySelectorAll<HTMLElement>(".grecaptcha-badge")].map(
            (badge) => getComputedStyle(badge).right,
          ),
        ),
      )
      .toEqual(["-186px", "-186px"]);

    const badgePoint = await page.evaluate(() => {
      const badge = document.querySelector<HTMLElement>(".grecaptcha-badge");
      const rect = badge?.getBoundingClientRect();
      return {
        x: window.innerWidth - 5,
        y: rect ? rect.top + rect.height / 2 : window.innerHeight - 44,
      };
    });
    await page.mouse.move(badgePoint.x, badgePoint.y);
    await expect
      .poll(() =>
        page.evaluate(() => {
          const hovered = [
            ...document.querySelectorAll<HTMLElement>(".grecaptcha-badge"),
          ].find((badge) => badge.matches(":hover"));
          return hovered ? getComputedStyle(hovered).right : null;
        }),
      )
      .toBe("0px");

    await page.mouse.move(200, 200);
    await expect
      .poll(() =>
        page.evaluate(() =>
          [...document.querySelectorAll<HTMLElement>(".grecaptcha-badge")].map(
            (badge) => getComputedStyle(badge).right,
          ),
        ),
      )
      .toEqual(["-186px", "-186px"]);

    expect(consoleErrors).toEqual([]);
    expect(externalRequests).toEqual([]);
  });

  test("contact, creator and press forms stay local and do not post to the live reference", async ({
    page,
  }) => {
    for (const route of ["/contact/", "/creators/", "/press/"]) {
      const response = await page.goto(route, { waitUntil: "load" });
      expect(response?.status(), route).toBe(200);
      const forms = page.locator("form");
      expect(await forms.count(), `${route} forms`).toBeGreaterThan(0);

      const details = await forms.evaluateAll((elements) =>
        elements.map((form) => ({
          action: form.getAttribute("action") ?? "",
          html: form.outerHTML,
        })),
      );
      for (const form of details) {
        expect(form.action, route).not.toContain("hireinfluence.com");
        expect(form.html, route).not.toContain("https://hireinfluence.com");
      }

      const html = await page.content();
      expect(html, route).not.toContain("action=\"https://hireinfluence.com");
      expect(html, route).not.toContain("action='https://hireinfluence.com");
    }
  });

  test("unknown routes return the local 404 page with a working home link", async ({
    page,
  }) => {
    const response = await page.goto("/this-route-was-not-captured/", {
      waitUntil: "load",
    });
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toHaveText("404");
    await expect(page.getByText("This page has not been captured")).toBeVisible();
    await page.getByRole("link", { name: "Back to home" }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page).toHaveTitle(
      "Award-Winning Influencer Marketing Agency | HireInfluence",
    );
  });
});
