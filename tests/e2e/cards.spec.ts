import { expect, test } from "@playwright/test";

test("project typography, editorial placeholders and skill badges stay within their layouts", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("#selected-projects-heading")).toHaveText(
    "Ideas Into Experiences",
  );
  await expect(page.locator("#skills [data-skill-card]")).toHaveCount(6);
  for (const { width, height } of [
    { width: 320, height: 780 },
    { width: 375, height: 812 },
    { width: 768, height: 900 },
    { width: 1366, height: 596 },
    { width: 1366, height: 480 },
    { width: 1920, height: 1080 },
  ]) {
    await page.setViewportSize({ width, height });
    const issues = await page.evaluate(() => {
      const issues: string[] = [];
      if (document.documentElement.scrollWidth > innerWidth)
        issues.push("document width");
      for (const element of document.querySelectorAll(
        "#selected-projects-heading, .project-placeholder, .project-monogram, .technology-badge",
      )) {
        const bounds = element.getBoundingClientRect();
        const range = document.createRange();
        range.selectNodeContents(element);
        const textBounds = range.getBoundingClientRect();
        if (
          textBounds.left < bounds.left - 1 ||
          textBounds.right > bounds.right + 1 ||
          textBounds.top < bounds.top - 1 ||
          textBounds.bottom > bounds.bottom + 1 ||
          element.scrollHeight > element.clientHeight + 2 ||
          element.scrollWidth > element.clientWidth + 2
        ) {
          issues.push(element.textContent?.trim() ?? "overflow");
        }
      }
      for (const card of document.querySelectorAll("[data-skill-card]")) {
        const heading = card.querySelector("h3");
        if (
          !heading ||
          card.textContent?.split(heading.textContent ?? "").length !== 2
        )
          issues.push("duplicate heading");
      }
      return issues;
    });
    expect(issues, width + " x " + height).toEqual([]);
  }
  await page.setViewportSize({ width: 1366, height: 480 });
  await page.locator("#projects").evaluate((node) => node.scrollIntoView());
  const title = await page.locator("#selected-projects-heading").boundingBox();
  const header = await page.locator(".site-header").boundingBox();
  expect(title!.y).toBeGreaterThan(header!.height);
  expect(title!.y + title!.height).toBeLessThan(480);
  await expect(page.locator(".project-monogram").first()).toHaveCSS(
    "white-space",
    "nowrap",
  );
  await expect(
    page.locator(".technology-badge").filter({ hasText: "GSAP" }),
  ).toContainText("Currently learning");
});

test("featured card spotlight follows the mouse and clears when reduced motion is enabled", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() =>
    sessionStorage.setItem("royal-preloader-seen", "true"),
  );
  await page.goto("/");
  const card = page.locator('[data-skill-category="frontend"]');
  await card.scrollIntoViewIfNeeded();
  await card.hover({ position: { x: 75, y: 72 } });
  await expect
    .poll(() =>
      card.evaluate((node) => node.style.getPropertyValue("--card-pointer-x")),
    )
    .not.toBe("");
  await expect
    .poll(() => card.evaluate((node) => node.style.transform))
    .toContain("rotate");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect
    .poll(() =>
      card.evaluate((node) => node.style.getPropertyValue("--card-pointer-x")),
    )
    .toBe("");
  await expect
    .poll(() => card.evaluate((node) => node.style.transform))
    .toBe("");
});
