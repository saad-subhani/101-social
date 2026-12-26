import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const baseURL = process.env.PREVIEW_URL ?? "http://127.0.0.1:3100";
const outputDir = path.join(process.cwd(), "docs", "screenshots", "phase-5");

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

async function captureTopAndFull(page, slug) {
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(outputDir, `${slug}-top.png`) });
  await settleReveals(page);
  await page.screenshot({
    path: path.join(outputDir, `${slug}-full.png`),
    fullPage: true,
  });
}

async function captureFull(page, slug) {
  await settleReveals(page);
  await page.screenshot({
    path: path.join(outputDir, `${slug}-full.png`),
    fullPage: true,
  });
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

  await desktopPage.goto(`${baseURL}/work`, { waitUntil: "networkidle" });
  await captureTopAndFull(desktopPage, "work-archive-desktop");

  await desktopPage.goto(
    `${baseURL}/work?category=Creator-led%20content`,
    { waitUntil: "networkidle" },
  );
  await captureFull(desktopPage, "work-archive-filtered-desktop");

  await desktopPage.goto(`${baseURL}/work/product-storytelling`, {
    waitUntil: "networkidle",
  });
  await captureTopAndFull(desktopPage, "case-study-desktop");

  await desktopPage.goto(`${baseURL}/work/launch-moments`, {
    waitUntil: "networkidle",
  });
  await captureFull(desktopPage, "case-study-alt-desktop");

  await desktopPage.goto(`${baseURL}/insights`, { waitUntil: "networkidle" });
  await captureTopAndFull(desktopPage, "insights-index-desktop");

  await desktopPage.goto(
    `${baseURL}/insights?category=Strategy%20%26%20briefs`,
    { waitUntil: "networkidle" },
  );
  await captureFull(desktopPage, "insights-index-filtered-desktop");

  await desktopPage.goto(`${baseURL}/insights/briefs-that-leave-room`, {
    waitUntil: "networkidle",
  });
  await captureTopAndFull(desktopPage, "article-desktop");

  await desktopPage.goto(
    `${baseURL}/insights/measurement-after-the-scroll`,
    { waitUntil: "networkidle" },
  );
  await captureFull(desktopPage, "article-alt-desktop");

  await desktopPage.goto(`${baseURL}/news`, { waitUntil: "networkidle" });
  await captureTopAndFull(desktopPage, "news-desktop");

  await desktopPage.goto(`${baseURL}/press`, { waitUntil: "networkidle" });
  await captureFull(desktopPage, "holding-press-desktop");

  expectingNotFound = true;
  const draftResponse = await desktopPage.goto(
    `${baseURL}/work/unpublished-preview-example`,
    { waitUntil: "networkidle" },
  );
  console.log("Draft work detail status:", draftResponse?.status());
  await desktopPage.screenshot({
    path: path.join(outputDir, "not-found-draft-work-desktop.png"),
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

  await tabletPage.goto(`${baseURL}/work`, { waitUntil: "networkidle" });
  await captureTopAndFull(tabletPage, "work-archive-tablet");

  await tabletPage.goto(`${baseURL}/work/product-storytelling`, {
    waitUntil: "networkidle",
  });
  await captureFull(tabletPage, "case-study-tablet");

  await tabletPage.goto(`${baseURL}/insights`, { waitUntil: "networkidle" });
  await captureTopAndFull(tabletPage, "insights-index-tablet");

  await tabletPage.goto(`${baseURL}/insights/briefs-that-leave-room`, {
    waitUntil: "networkidle",
  });
  await captureFull(tabletPage, "article-tablet");

  await tabletPage.goto(`${baseURL}/news`, { waitUntil: "networkidle" });
  await captureFull(tabletPage, "news-tablet");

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

  await mobilePage.goto(`${baseURL}/work`, { waitUntil: "networkidle" });
  await captureTopAndFull(mobilePage, "work-archive-mobile");

  await mobilePage.goto(`${baseURL}/work/product-storytelling`, {
    waitUntil: "networkidle",
  });
  await captureFull(mobilePage, "case-study-mobile");

  await mobilePage.goto(`${baseURL}/insights`, { waitUntil: "networkidle" });
  await captureTopAndFull(mobilePage, "insights-index-mobile");

  await mobilePage.goto(`${baseURL}/insights/briefs-that-leave-room`, {
    waitUntil: "networkidle",
  });
  await captureFull(mobilePage, "article-mobile");

  await mobilePage.goto(`${baseURL}/news`, { waitUntil: "networkidle" });
  await captureFull(mobilePage, "news-mobile");

  await desktop.close();
  await tablet.close();
  await mobile.close();

  if (errors.length > 0) {
    console.error("Browser errors captured:", errors);
    process.exitCode = 1;
  } else {
    console.log("Captured Phase 5 screenshots in", outputDir);
  }
} finally {
  await browser.close();
}
