import { expect, test } from "@playwright/test";

type Rgb = [number, number, number];

function parseRgb(value: string): Rgb {
  const match = value.match(/rgba?\(([^)]+)\)/);
  if (!match) {
    throw new Error(`Unsupported colour value: ${value}`);
  }
  const parts = match[1]
    .split(/[,\s/]+/)
    .filter(Boolean)
    .map(Number);
  return [parts[0], parts[1], parts[2]];
}

function channel(value: number): number {
  const normalized = value / 255;
  return normalized <= 0.04045
    ? normalized / 12.92
    : ((normalized + 0.055) / 1.055) ** 2.4;
}

function luminance([red, green, blue]: Rgb): number {
  return (
    0.2126 * channel(red) + 0.7152 * channel(green) + 0.0722 * channel(blue)
  );
}

function contrastRatio(foreground: string, background: string): number {
  const first = luminance(parseRgb(foreground));
  const second = luminance(parseRgb(background));
  const lighter = Math.max(first, second);
  const darker = Math.min(first, second);
  return (lighter + 0.05) / (darker + 0.05);
}

test.describe("Phase 3 homepage", () => {
  test("renders the honest homepage with every planned section and noindex", async ({
    page,
  }) => {
    const browserErrors: string[] = [];
    const externalRequests: string[] = [];
    const origin = new URL(
      test.info().project.use.baseURL ?? "http://127.0.0.1:3100",
    ).origin;

    page.on("console", (message) => {
      if (message.type() === "error") browserErrors.push(message.text());
    });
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

    const response = await page.goto("/", { waitUntil: "networkidle" });
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(
      /Creator-led influencer marketing \| 101 Social/,
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /nofollow/,
    );

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Make culture your next campaign.",
      }),
    ).toBeVisible();
    await expect(page.getByText("Phase 3 · Homepage review")).toBeVisible();
    await expect(
      page.getByText(/Draft homepage copy for owner review/i),
    ).toBeVisible();

    for (const section of [
      "hero",
      "what-we-do",
      "selected-work",
      "approach",
      "services",
      "about",
      "closing-cta",
    ]) {
      await expect(
        page.locator(`main [data-section="${section}"]`),
        `section ${section}`,
      ).toBeVisible();
    }

    for (const heading of [
      "Three connected pillars, one clear brief.",
      "Work shaped for the way people watch.",
      "A clear path from brief to learning.",
      "Six ways we can help.",
      "An agency built for the creator era.",
      "Let's build something worth talking about.",
    ]) {
      await expect(
        page.getByRole("heading", { level: 2, name: heading }),
      ).toBeVisible();
    }

    const tokens = await page.evaluate(() => {
      const styles = getComputedStyle(document.documentElement);
      return {
        ink: styles.getPropertyValue("--ink").trim().toUpperCase(),
        paper: styles.getPropertyValue("--paper").trim().toUpperCase(),
        accent: styles.getPropertyValue("--accent").trim().toUpperCase(),
        muted: styles.getPropertyValue("--muted").trim().toUpperCase(),
        darkMuted: styles.getPropertyValue("--dark-muted").trim().toUpperCase(),
        line: styles.getPropertyValue("--line").trim().toUpperCase(),
        headerHeight: styles.getPropertyValue("--header-height").trim(),
      };
    });
    expect(tokens).toEqual({
      ink: "#17231F",
      paper: "#F7F6F0",
      accent: "#DDFC67",
      muted: "#50605A",
      darkMuted: "#C3CCC3",
      line: "#D9DED5",
      headerHeight: "4.75rem",
    });

    // Hero and closing calls to action point at reserved internal routes.
    const hero = page.locator('[data-section="hero"]');
    await expect(
      hero.getByRole("link", { name: "Start a campaign" }),
    ).toHaveAttribute("href", "/contact");
    await expect(
      hero.getByRole("link", { name: "Explore our work" }),
    ).toHaveAttribute("href", "/work");

    const closing = page.locator('[data-section="closing-cta"]');
    await expect(
      closing.getByRole("link", { name: "Start a campaign" }),
    ).toHaveAttribute("href", "/contact");
    await expect(
      closing.getByRole("link", { name: "Creator application" }),
    ).toHaveAttribute("href", "/creators");
    await expect(
      page
        .locator('[data-section="selected-work"]')
        .getByRole("link", { name: "View all work" }),
    ).toHaveAttribute("href", "/work");
    await expect(
      page
        .locator('[data-section="approach"]')
        .getByRole("link", { name: "Explore our process" }),
    ).toHaveAttribute("href", "/services/process");
    await expect(
      page
        .locator('[data-section="about"]')
        .getByRole("link", { name: "More about 101 Social" }),
    ).toHaveAttribute("href", "/about");

    // Three pillars, three labelled illustrative concepts and six proposed
    // service cards, all linked only to reserved internal routes.
    const pillars = page.getByTestId("pillar");
    await expect(pillars).toHaveCount(3);
    const pillarHrefs = await pillars
      .locator("a")
      .evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute("href")));
    expect(pillarHrefs).toEqual([
      "/services/creator-sourcing",
      "/services/content-production",
      "/services/measurement",
    ]);

    const concepts = page.getByTestId("illustrative-concept");
    await expect(concepts).toHaveCount(3);
    for (let index = 0; index < 3; index += 1) {
      const concept = concepts.nth(index);
      await expect(concept).toContainText("Illustrative concept");
      await expect(concept).toContainText("Capability example only");
      expect(await concept.locator("a").count()).toBe(0);
    }
    expect(await page.locator('main a[href^="/work/"]').count()).toBe(0);

    const platformPanel = page.getByTestId("proposed-platforms");
    await expect(platformPanel).toContainText(
      "Proposed platform focus — pending confirmation",
    );
    await expect(platformPanel).toContainText(
      /no platform logos, partnerships or certifications are implied/i,
    );
    const platformHrefs = await platformPanel
      .locator("a")
      .evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute("href")));
    expect(platformHrefs).toEqual([
      "/platforms/instagram",
      "/platforms/tiktok",
      "/platforms/youtube",
    ]);

    await expect(page.getByTestId("process-list").getByRole("listitem")).toHaveCount(4);
    for (const step of [
      "Align on goals",
      "Find the right voices",
      "Build and activate",
      "Learn and optimize",
    ]) {
      await expect(
        page.getByTestId("process-list").getByRole("heading", { name: step }),
      ).toBeVisible();
    }

    const serviceCards = page.getByTestId("service-card");
    await expect(serviceCards).toHaveCount(6);
    const serviceHrefs = await serviceCards
      .locator("a")
      .evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute("href")));
    expect(serviceHrefs.sort()).toEqual(
      [
        "/services/influencer-campaigns",
        "/services/creator-sourcing",
        "/services/content-production",
        "/services/paid-social",
        "/services/ambassadors-affiliates",
        "/services/events-activations",
      ].sort(),
    );
    await expect(page.getByTestId("pending-note")).toContainText(
      /pending owner confirmation/i,
    );

    // Trust and Insights stay omitted while approved data and articles do not
    // exist: no empty modules, invented proof words, quotes or insight links.
    await expect(page.locator('[data-section="insights"]')).toHaveCount(0);
    await expect(page.getByTestId("approved-testimonials")).toHaveCount(0);
    await expect(page.getByTestId("approved-awards")).toHaveCount(0);
    await expect(page.getByTestId("approved-partners")).toHaveCount(0);
    expect(await page.locator("main blockquote").count()).toBe(0);
    expect(await page.locator('main a[href="/insights"]').count()).toBe(0);
    const mainText = (await page.locator("main").textContent()) ?? "";
    expect(mainText).not.toMatch(/award-winning|trusted by|our clients|testimonial/i);

    // Media is honest: abstract placeholders only, no borrowed imagery, video
    // players, fake logos or play controls.
    const figures = page.locator("main figure");
    await expect(figures).toHaveCount(6);
    for (let index = 0; index < 6; index += 1) {
      await expect(figures.nth(index)).toContainText("Media pending");
      await expect(figures.nth(index).locator("figcaption")).not.toBeEmpty();
    }
    expect(await page.locator("img, video, iframe, canvas").count()).toBe(0);
    expect(
      await page.getByRole("button", { name: /play|watch/i }).count(),
    ).toBe(0);

    // Placeholders never become live links, forms or a public "101digital" mark.
    expect(await page.locator('a[href^="mailto:"]').count()).toBe(0);
    expect(await page.locator('a[href^="tel:"]').count()).toBe(0);
    expect(await page.locator('a[href*="wa.me"]').count()).toBe(0);
    expect(await page.locator('a[href^="http"]').count()).toBe(0);
    expect(await page.locator("form, input, textarea, select").count()).toBe(0);
    expect((await page.locator("body").textContent()) ?? "").not.toMatch(
      /101digital/i,
    );

    // Footer is real navigation with a computed year and no guessed details.
    const footer = page.locator("footer");
    await expect(footer).toContainText(`© ${new Date().getFullYear()} 101 Social`);
    await expect(
      footer.getByRole("link", { name: "Services", exact: true }),
    ).toHaveAttribute("href", "/services");
    await expect(
      footer.getByText(/contact details, social links and legal pages appear only after approval/i),
    ).toBeVisible();

    expect(externalRequests).toEqual([]);
    expect(browserErrors).toEqual([]);
  });

  test("self-hosts Manrope and Inter without remote font requests", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    const fontInfo = await page.evaluate(async () => {
      await document.fonts.ready;
      const h1 = document.querySelector("h1");
      const body = document.body;
      const resources = performance
        .getEntriesByType("resource")
        .map((entry) => entry.name)
        .filter((name) => name.includes(".woff2"));
      return {
        headingFamily: getComputedStyle(h1!).fontFamily.toLowerCase(),
        bodyFamily: getComputedStyle(body).fontFamily.toLowerCase(),
        loadedFaces: Array.from(document.fonts)
          .filter((face) => face.status === "loaded")
          .map((face) => face.family.toLowerCase()),
        resources,
        fontLinks: Array.from(
          document.querySelectorAll('link[rel="preload"][as="font"]'),
        ).map((link) => link.getAttribute("href") ?? ""),
      };
    });

    expect(fontInfo.headingFamily).toContain("manrope");
    expect(fontInfo.bodyFamily).toContain("inter");
    expect(fontInfo.loadedFaces.length).toBeGreaterThanOrEqual(2);
    expect(fontInfo.loadedFaces.join(" ")).toContain("manrope");
    expect(fontInfo.loadedFaces.join(" ")).toContain("inter");
    expect(fontInfo.resources.length).toBeGreaterThanOrEqual(2);

    const origin = new URL(page.url()).origin;
    for (const url of [...fontInfo.resources, ...fontInfo.fontLinks]) {
      const resolved = new URL(url, page.url());
      expect(resolved.origin, `font request ${url}`).toBe(origin);
    }

    expect(
      await page
        .locator(
          'link[href*="fonts.googleapis"], link[href*="fonts.gstatic"], link[href*="use.typekit"]',
        )
        .count(),
    ).toBe(0);
  });

  test("key foreground/background pairs meet WCAG AA contrast", async ({
    page,
  }) => {
    await page.goto("/");

    const colors = await page.evaluate(() => {
      const backgroundOf = (element: Element | null): string => {
        let node: Element | null = element;
        while (node) {
          const background = getComputedStyle(node).backgroundColor;
          if (
            background &&
            background !== "rgba(0, 0, 0, 0)" &&
            background !== "transparent"
          ) {
            return background;
          }
          node = node.parentElement;
        }
        return "rgb(255, 255, 255)";
      };

      const pairs: Record<string, { color: string; background: string }> = {};
      const add = (name: string, element: Element | null) => {
        if (!element) throw new Error(`Missing element for ${name}`);
        pairs[name] = {
          color: getComputedStyle(element).color,
          background: backgroundOf(element),
        };
      };

      add("h1", document.querySelector("h1"));
      add("heroLead", document.querySelector("h1 + p"));
      add(
        "headerCta",
        Array.from(document.querySelectorAll('header a[href="/contact"]')).at(
          -1,
        ) ?? null,
      );
      add("footerLink", document.querySelector('footer a[href="/about"]'));
      add("darkTitle", document.querySelector("#process-title"));
      add(
        "darkLead",
        document.querySelector("#process-title")?.parentElement
          ?.nextElementSibling ?? null,
      );
      add("servicesLead", document.querySelector("#services-title + p"));
      add(
        "serviceOutcome",
        document.querySelector('[data-testid="service-card"] p'),
      );
      add(
        "serviceLink",
        document.querySelector('main a[href="/services/influencer-campaigns"]'),
      );
      add(
        "platformLink",
        document.querySelector('[data-testid="proposed-platforms"] a'),
      );
      add("pendingNote", document.querySelector('[data-testid="pending-note"]'));
      add("closingTitle", document.querySelector("#closing-title"));
      add(
        "closingNote",
        document.querySelector('[data-section="closing-cta"] p:last-of-type'),
      );
      return pairs;
    });

    for (const [name, pair] of Object.entries(colors)) {
      const ratio = contrastRatio(pair.color, pair.background);
      expect(
        ratio,
        `${name}: ${pair.color} on ${pair.background} = ${ratio.toFixed(2)}:1`,
      ).toBeGreaterThanOrEqual(4.5);
    }
  });

  test("scroll reveal stays visible without JS and respects reduced motion", async ({
    browser,
    page,
  }) => {
    // With JavaScript enabled, below-fold blocks start pending, then reveal
    // one-shot as each block enters the viewport.
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.waitForTimeout(200);

    const revealLocator = page.locator("[data-reveal-state]");
    const initialStates = await revealLocator.evaluateAll((elements) =>
      elements.map((element) => element.getAttribute("data-reveal-state")),
    );
    expect(initialStates).toContain("pending");

    const count = await revealLocator.count();
    for (let index = 0; index < count; index += 1) {
      await revealLocator.nth(index).scrollIntoViewIfNeeded();
      await page.waitForTimeout(100);
    }
    await page.waitForTimeout(700);

    const finalStates = await revealLocator.evaluateAll((elements) =>
      elements.map((element) => ({
        state: element.getAttribute("data-reveal-state"),
        opacity: getComputedStyle(element).opacity,
      })),
    );
    for (const item of finalStates) {
      expect(item.state).toBe("visible");
      expect(item.opacity).toBe("1");
    }

    // No JavaScript: server-rendered content stays fully visible.
    const noJsContext = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 1280, height: 900 },
    });
    const noJsPage = await noJsContext.newPage();
    await noJsPage.goto("/", { waitUntil: "load" });
    await expect(
      noJsPage.getByRole("heading", {
        level: 1,
        name: "Make culture your next campaign.",
      }),
    ).toBeVisible();
    const noJsStates = await noJsPage
      .locator("[data-reveal-state]")
      .evaluateAll((elements) =>
        elements.map((element) => ({
          state: element.getAttribute("data-reveal-state"),
          opacity: getComputedStyle(element).opacity,
        })),
      );
    expect(noJsStates.length).toBeGreaterThan(0);
    for (const item of noJsStates) {
      expect(item.state).toBe("static");
      expect(item.opacity).toBe("1");
    }
    await noJsContext.close();

    // Reduced motion: no pending hides, and transitions collapse to instant.
    const reducedContext = await browser.newContext({
      reducedMotion: "reduce",
      viewport: { width: 1440, height: 900 },
    });
    const reducedPage = await reducedContext.newPage();
    await reducedPage.goto("/", { waitUntil: "networkidle" });
    await reducedPage.waitForTimeout(200);
    const reducedStates = await reducedPage
      .locator("[data-reveal-state]")
      .evaluateAll((elements) =>
        elements.map((element) => ({
          state: element.getAttribute("data-reveal-state"),
          opacity: getComputedStyle(element).opacity,
        })),
      );
    for (const item of reducedStates) {
      expect(item.state).toBe("static");
      expect(item.opacity).toBe("1");
    }
    const motion = await reducedPage.evaluate(() => {
      const ctas = Array.from(
        document.querySelectorAll('header a[href="/contact"]'),
      );
      const cta = ctas.at(-1);
      const styles = cta ? getComputedStyle(cta) : null;
      const durations = (styles?.transitionDuration ?? "0s")
        .split(",")
        .map((value) => parseFloat(value.trim()));
      return {
        durations,
        scrollBehavior: getComputedStyle(document.documentElement)
          .scrollBehavior,
      };
    });
    expect(motion.scrollBehavior).toBe("auto");
    expect(motion.durations.length).toBeGreaterThan(0);
    for (const duration of motion.durations) {
      expect(duration).toBeLessThanOrEqual(0.001);
    }
    await reducedContext.close();
  });

  test("does not overflow at mobile, tablet or desktop widths", async ({
    page,
  }) => {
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
        headerHeight: document
          .querySelector("header")
          ?.getBoundingClientRect().height,
      }));

      expect(
        metrics.scrollWidth,
        `horizontal overflow at ${viewport.width}px`,
      ).toBeLessThanOrEqual(metrics.clientWidth);
      expect(metrics.headingSize).toBeGreaterThan(40);
      expect(metrics.headerHeight).toBeGreaterThan(44);
    }
  });
});
