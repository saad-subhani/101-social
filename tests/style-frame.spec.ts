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

test.describe("Phase 2 visual style frame", () => {
  test("renders the style frame with tokens, placeholders and noindex", async ({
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
    await expect(page).toHaveTitle(/Visual style frame \| 101 Social/);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Make culture your next campaign.",
      }),
    ).toBeVisible();
    await expect(page.getByText("Phase 2 · Visual style frame")).toBeVisible();
    await expect(
      page.getByText(
        "Working design preview — not the final homepage. Every navigation link opens an honest holding page for now.",
      ),
    ).toBeVisible();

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

    const swatches = page.getByTestId("palette-swatches");
    await expect(swatches.getByRole("listitem")).toHaveCount(8);
    await expect(swatches).toContainText("--ink");
    await expect(swatches).toContainText("--accent");
    await expect(swatches).toContainText("#DDFC67");

    await expect(
      page.getByRole("heading", { level: 2, name: /A warm editorial system/ }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 2, name: "A small kit with clear rules." }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 2, name: /Ready for real imagery/ }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: "Let's build something worth talking about.",
      }),
    ).toBeVisible();
    await expect(page.getByTestId("process-list").getByRole("listitem")).toHaveCount(4);

    // Media is honest: abstract placeholders only, never borrowed imagery or
    // a fake player state.
    const mediaFrames = page.getByTestId("media-grid").locator("figure");
    await expect(mediaFrames).toHaveCount(3);
    for (let index = 0; index < 3; index += 1) {
      await expect(mediaFrames.nth(index)).toContainText("Media pending");
      await expect(mediaFrames.nth(index).locator("figcaption")).not.toBeEmpty();
    }
    expect(await page.locator("img, video, iframe, canvas").count()).toBe(0);
    expect(
      await page.getByRole("button", { name: /play|watch/i }).count(),
    ).toBe(0);

    // Placeholders never become live links or forms.
    expect(await page.locator('a[href^="mailto:"]').count()).toBe(0);
    expect(await page.locator('a[href^="tel:"]').count()).toBe(0);
    expect(await page.locator('a[href*="wa.me"]').count()).toBe(0);
    expect(await page.locator('a[href^="http"]').count()).toBe(0);
    expect(await page.locator("form, input, textarea, select").count()).toBe(0);

    // Footer is real navigation with a computed year, no legal/social guesses.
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
      const headerCtas = Array.from(
        document.querySelectorAll('header a[href="/contact"]'),
      );
      add("headerCta", headerCtas.at(-1) ?? null);
      add("footerLink", document.querySelector('footer a[href="/about"]'));
      const darkTitle = document.querySelector("#media-title");
      add("darkTitle", darkTitle);
      add("darkLead", darkTitle?.parentElement?.nextElementSibling ?? null);
      return pairs;
    });

    const minimums: Record<string, number> = {
      h1: 4.5,
      heroLead: 4.5,
      headerCta: 4.5,
      footerLink: 4.5,
      darkTitle: 4.5,
      darkLead: 4.5,
    };

    for (const [name, pair] of Object.entries(colors)) {
      const ratio = contrastRatio(pair.color, pair.background);
      expect(
        ratio,
        `${name}: ${pair.color} on ${pair.background} = ${ratio.toFixed(2)}:1`,
      ).toBeGreaterThanOrEqual(minimums[name]);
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
      await page.waitForTimeout(120);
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
