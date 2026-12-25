import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const baseURL = process.env.PREVIEW_URL ?? "http://127.0.0.1:3100";
const outputDir = path.join(process.cwd(), "docs", "screenshots", "phase-3");

fs.mkdirSync(outputDir, { recursive: true });

async function settleReveals(page) {
  await page.evaluate(async () => {
    const step = Math.max(Math.floor(window.innerHeight * 0.65), 280);
    for (let y = 0; y <= document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => window.setTimeout(resolve, 90));
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await new Promise((resolve) => window.setTimeout(resolve, 500));
    window.scrollTo(0, 0);
    await new Promise((resolve) => window.setTimeout(resolve, 250));
  });
  await page.waitForTimeout(250);
}

const browser = await chromium.launch();

try {
  const errors = [];

  const desktop = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const desktopPage = await desktop.newPage();
  let expectingNotFound = false;
  desktopPage.on("console", (message) => {
    if (message.type() !== "error") return;
    if (expectingNotFound && message.text().includes("404")) return;
    errors.push(message.text());
  });
  desktopPage.on("pageerror", (error) => errors.push(error.message));

  await desktopPage.goto(`${baseURL}/`, { waitUntil: "networkidle" });
  await desktopPage.screenshot({
    path: path.join(outputDir, "home-desktop-top.png"),
  });
  await settleReveals(desktopPage);
  await desktopPage.screenshot({
    path: path.join(outputDir, "home-desktop-full.png"),
    fullPage: true,
  });

  await desktopPage.goto(`${baseURL}/`, { waitUntil: "networkidle" });
  await desktopPage.getByRole("button", { name: "Services" }).click();
  await desktopPage
    .locator("#header-services-menu")
    .waitFor({ state: "visible" });
  await desktopPage.waitForTimeout(350);
  await desktopPage.screenshot({
    path: path.join(outputDir, "services-menu-open.png"),
  });

  await desktopPage.goto(`${baseURL}/services/influencer-campaigns`, {
    waitUntil: "networkidle",
  });
  await desktopPage.screenshot({
    path: path.join(outputDir, "holding-page-desktop.png"),
  });

  expectingNotFound = true;
  const notFoundResponse = await desktopPage.goto(
    `${baseURL}/phase-3-unknown-route`,
    { waitUntil: "networkidle" },
  );
  console.log("404 status:", notFoundResponse?.status());
  await desktopPage.screenshot({
    path: path.join(outputDir, "not-found-desktop.png"),
  });
  expectingNotFound = false;

  const tablet = await browser.newContext({
    viewport: { width: 768, height: 1024 },
  });
  const tabletPage = await tablet.newPage();
  tabletPage.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  tabletPage.on("pageerror", (error) => errors.push(error.message));

  await tabletPage.goto(`${baseURL}/`, { waitUntil: "networkidle" });
  await tabletPage.screenshot({
    path: path.join(outputDir, "home-tablet-top.png"),
  });
  await settleReveals(tabletPage);
  await tabletPage.screenshot({
    path: path.join(outputDir, "home-tablet-full.png"),
    fullPage: true,
  });

  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const mobilePage = await mobile.newPage();
  mobilePage.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  mobilePage.on("pageerror", (error) => errors.push(error.message));

  await mobilePage.goto(`${baseURL}/`, { waitUntil: "networkidle" });
  await mobilePage.screenshot({
    path: path.join(outputDir, "home-mobile-top.png"),
  });
  await settleReveals(mobilePage);
  await mobilePage.screenshot({
    path: path.join(outputDir, "home-mobile-full.png"),
    fullPage: true,
  });

  await mobilePage.goto(`${baseURL}/`, { waitUntil: "networkidle" });
  await mobilePage.getByRole("button", { name: "Open menu" }).click();
  await mobilePage.getByTestId("mobile-drawer").waitFor({ state: "visible" });
  await mobilePage.waitForTimeout(400);
  await mobilePage.screenshot({
    path: path.join(outputDir, "mobile-drawer-open.png"),
  });

  await desktop.close();
  await tablet.close();
  await mobile.close();

  if (errors.length > 0) {
    console.error("Browser errors captured:", errors);
    process.exitCode = 1;
  } else {
    console.log("Captured Phase 3 screenshots in", outputDir);
  }
} finally {
  await browser.close();
}
