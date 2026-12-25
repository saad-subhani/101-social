import { expect, test } from "@playwright/test";
import {
  allServiceHrefs,
  contactMenuLinks,
  footerGroups,
} from "../src/config/navigation";

test.describe("Phase 2 responsive shell", () => {
  test("desktop Services and Contact menus open, close and restore focus", async ({
    page,
  }) => {
    const browserErrors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") browserErrors.push(message.text());
    });
    page.on("pageerror", (error) => browserErrors.push(error.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    const desktopNav = page.getByRole("navigation", { name: "Primary" });
    await expect(desktopNav).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Open menu" }),
    ).toBeHidden();

    const servicesTrigger = desktopNav.getByRole("button", {
      name: "Services",
    });
    const servicesMenu = page.locator("#header-services-menu");

    await expect(servicesTrigger).toHaveAttribute("aria-expanded", "false");
    await servicesTrigger.click();
    await expect(servicesTrigger).toHaveAttribute("aria-expanded", "true");
    await expect(servicesMenu).toBeVisible();
    await expect(servicesMenu.getByRole("link")).toHaveCount(
      allServiceHrefs.length,
    );
    for (const href of allServiceHrefs) {
      await expect(
        servicesMenu.locator(`a[href="${href}"]`),
      ).toHaveCount(1);
    }

    // Tab moves into the open disclosure in DOM order.
    await page.keyboard.press("Tab");
    await expect(page.locator(":focus")).toHaveAttribute("href", "/services");
    expect(
      await page.evaluate(() =>
        document
          .querySelector("#header-services-menu")
          ?.contains(document.activeElement),
      ),
    ).toBe(true);

    // Escape closes and returns focus to the trigger.
    await page.keyboard.press("Escape");
    await expect(servicesTrigger).toHaveAttribute("aria-expanded", "false");
    await expect(servicesMenu).toBeHidden();
    await expect(servicesTrigger).toBeFocused();

    // Reopen and close by clicking outside the header.
    await servicesTrigger.click();
    await expect(servicesMenu).toBeVisible();
    await page.mouse.click(12, 560);
    await expect(servicesMenu).toBeHidden();
    await expect(servicesTrigger).toHaveAttribute("aria-expanded", "false");

    // Contact disclosure lists the three inquiry paths.
    const contactTrigger = desktopNav.getByRole("button", {
      name: "Contact",
    });
    const contactMenu = page.locator("#header-contact-menu");
    await contactTrigger.click();
    await expect(contactTrigger).toHaveAttribute("aria-expanded", "true");
    await expect(contactMenu).toBeVisible();
    await expect(contactMenu.getByRole("link")).toHaveCount(
      contactMenuLinks.length,
    );
    await expect(
      contactMenu.getByRole("link", { name: /Brand inquiry/ }),
    ).toHaveAttribute("href", "/contact");
    await expect(
      contactMenu.getByRole("link", { name: /Creator application/ }),
    ).toHaveAttribute("href", "/creators");
    await expect(
      contactMenu.getByRole("link", { name: /Press & media/ }),
    ).toHaveAttribute("href", "/press");

    // Opening Services while Contact is open swaps disclosures.
    await servicesTrigger.click();
    await expect(servicesMenu).toBeVisible();
    await expect(contactMenu).toBeHidden();
    await page.keyboard.press("Escape");
    await expect(servicesTrigger).toBeFocused();

    await contactTrigger.click();
    await expect(contactMenu).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(contactMenu).toBeHidden();
    await expect(contactTrigger).toBeFocused();

    // Header controls keep a 44px minimum target.
    for (const control of [
      servicesTrigger,
      contactTrigger,
      desktopNav.getByRole("link", { name: "Work" }),
      page.locator('header a[href="/contact"]').last(),
    ]) {
      const box = await control.boundingBox();
      expect(box, "control box").not.toBeNull();
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }

    expect(browserErrors).toEqual([]);
  });

  test("sticky header compacts on scroll and marks the active route", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    const header = page.locator("header").first();
    await expect(header).toHaveAttribute("data-scrolled", "false");
    const topHeight = await header.evaluate(
      (element) => element.getBoundingClientRect().height,
    );

    await page.evaluate(() => window.scrollTo(0, 700));
    await expect(header).toHaveAttribute("data-scrolled", "true");
    await page.waitForTimeout(350);

    const scrolled = await header.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      return { top: rect.top, height: rect.height };
    });
    expect(Math.abs(scrolled.top)).toBeLessThan(1);
    expect(scrolled.height).toBeLessThan(topHeight);

    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(header).toHaveAttribute("data-scrolled", "false");

    await page.goto("/work");
    const desktopNav = page.getByRole("navigation", { name: "Primary" });
    await expect(
      desktopNav.getByRole("link", { name: "Work", exact: true }),
    ).toHaveAttribute("aria-current", "page");

    await page.goto("/services/process");
    const servicesTrigger = desktopNav.getByRole("button", {
      name: "Services",
    });
    await expect(servicesTrigger).toHaveAttribute("data-active", "true");
    await servicesTrigger.click();
    await expect(
      page.locator("#header-services-menu").getByRole("link", {
        name: "Our process",
      }),
    ).toHaveAttribute("aria-current", "page");
  });

  test("mobile drawer traps focus, locks scroll and restores focus", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const toggle = page.getByRole("button", { name: "Open menu" });
    await expect(toggle).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Primary" })).toBeHidden();

    const toggleBox = await toggle.boundingBox();
    expect(toggleBox).not.toBeNull();
    expect(toggleBox!.width).toBeGreaterThanOrEqual(44);
    expect(toggleBox!.height).toBeGreaterThanOrEqual(44);

    await toggle.click();
    const drawer = page.getByTestId("mobile-drawer");
    await expect(drawer).toBeVisible();
    await expect(drawer).toHaveAttribute("role", "dialog");
    await expect(drawer).toHaveAttribute("aria-modal", "true");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");

    const closeButton = drawer.getByRole("button", { name: "Close menu" });
    await expect(closeButton).toBeFocused();
    const closeBox = await closeButton.boundingBox();
    expect(closeBox).not.toBeNull();
    expect(closeBox!.width).toBeGreaterThanOrEqual(44);
    expect(closeBox!.height).toBeGreaterThanOrEqual(44);

    // Scroll lock is applied while the modal drawer is open.
    expect(
      await page.evaluate(() => getComputedStyle(document.body).overflow),
    ).toBe("hidden");

    // Shift+Tab from the first focusable element wraps to the last.
    const brandLink = drawer.getByRole("link", {
      name: "101 Social — home",
    });
    await brandLink.focus();
    await page.keyboard.press("Shift+Tab");
    const wrappedToLast = await page.evaluate(() => {
      const drawerElement = document.querySelector(
        '[data-testid="mobile-drawer"]',
      );
      const focusable = drawerElement
        ? Array.from(
            drawerElement.querySelectorAll(
              'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])',
            ),
          ).filter((element) => (element as HTMLElement).getClientRects().length > 0)
        : [];
      return (
        drawerElement?.contains(document.activeElement) === true &&
        document.activeElement === focusable[focusable.length - 1]
      );
    });
    expect(wrappedToLast).toBe(true);

    // Tab from the last focusable element wraps back to the first.
    await page.keyboard.press("Tab");
    await expect(brandLink).toBeFocused();

    // Native details disclosure exposes the service links in the drawer.
    await drawer.locator("summary").click();
    const drawerServiceLink = drawer.getByRole("link", {
      name: "Influencer campaigns",
    });
    await expect(drawerServiceLink).toBeVisible();
    await expect(drawerServiceLink).toHaveAttribute(
      "href",
      "/services/influencer-campaigns",
    );

    // All drawer links are internal and every target row meets the 44px target.
    const drawerHrefs = await drawer
      .locator("a[href]")
      .evaluateAll((anchors) =>
        anchors.map((anchor) => anchor.getAttribute("href") ?? ""),
      );
    for (const href of drawerHrefs) {
      expect(href.startsWith("/") || href.startsWith("#")).toBe(true);
    }
    const primaryRowBox = await drawer
      .getByRole("link", { name: "Work", exact: true })
      .boundingBox();
    expect(primaryRowBox!.height).toBeGreaterThanOrEqual(44);

    // Escape closes, unlocks scroll and returns focus to the menu button.
    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(
      await page.evaluate(() => getComputedStyle(document.body).overflow),
    ).not.toBe("hidden");

    // Close button also closes and restores focus.
    await toggle.click();
    await expect(drawer).toBeVisible();
    await drawer.getByRole("button", { name: "Close menu" }).click();
    await expect(drawer).toBeHidden();
    await expect(toggle).toBeFocused();
  });

  test("tablet drawer closes from the backdrop and navigates via links", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 768, height: 900 });
    await page.goto("/");

    const toggle = page.getByRole("button", { name: "Open menu" });
    await expect(toggle).toBeVisible();
    await toggle.click();

    const drawer = page.getByTestId("mobile-drawer");
    const layer = page.getByTestId("mobile-drawer-layer");
    await expect(drawer).toBeVisible();

    const layerBox = await layer.boundingBox();
    const drawerBox = await drawer.boundingBox();
    expect(layerBox).not.toBeNull();
    expect(drawerBox).not.toBeNull();
    expect(drawerBox!.width).toBeLessThan(layerBox!.width);

    // Click the visible backdrop to the left of the drawer.
    await page.mouse.click(40, 300);
    await expect(drawer).toBeHidden();
    await expect(toggle).toBeFocused();

    // Reopen and navigate through a drawer link.
    await toggle.click();
    await expect(drawer).toBeVisible();
    await drawer.getByRole("link", { name: "Work", exact: true }).click();
    await expect(page).toHaveURL(/\/work$/);
    await expect(page.getByTestId("mobile-drawer")).toHaveCount(0);
    await expect(
      page.getByRole("heading", { level: 1, name: "Work", exact: true }),
    ).toBeVisible();
  });

  test("footer lists approved navigation only and never emits placeholder links", async ({
    page,
  }) => {
    await page.goto("/");
    const footer = page.locator("footer");
    await expect(footer).toBeVisible();
    await expect(footer).toContainText(
      `© ${new Date().getFullYear()} 101 Social`,
    );

    for (const group of footerGroups) {
      await expect(footer.getByText(group.title, { exact: true })).toBeVisible();
      for (const link of group.links) {
        const footerLink = footer.locator(`a[href="${link.href}"]`).first();
        await expect(footerLink).toContainText(link.label);
      }
    }

    expect(await footer.locator('a[href^="mailto:"]').count()).toBe(0);
    expect(await footer.locator('a[href^="tel:"]').count()).toBe(0);
    expect(await footer.locator('a[href^="http"]').count()).toBe(0);
    expect(await footer.locator('a[href*="/privacy"]').count()).toBe(0);
    expect(await footer.locator('a[href*="/terms"]').count()).toBe(0);
    expect(await footer.locator('a[href*="/news"]').count()).toBe(0);
  });

  test("skip link is the first tab stop and jumps to main content", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Skip to main content" });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main-content$/);
    await expect(page.locator("main#main-content")).toBeVisible();
  });
});
