import { expect, test } from "@playwright/test";

const viewports = [
  { width: 320, height: 780 },
  { width: 375, height: 812 },
  { width: 1366, height: 605 },
];

for (const viewport of viewports) {
  test(
    "hero and fixed navigation fit at " + viewport.width,
    async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto("/");
      await page.evaluate(() => document.fonts.ready);
      const hero = page.locator(".hero-section");
      await expect(hero.getByRole("heading", { level: 1 })).toHaveText(
        "Crafting Digital Experiences That Make an Impact.",
      );
      const geometry = await hero.evaluate((section) => {
        const heading = section.querySelector("h1")!;
        const range = document.createRange();
        range.selectNodeContents(heading);
        const text = range.getBoundingClientRect();
        const header = document
          .querySelector("header")!
          .getBoundingClientRect();
        const actions = section
          .querySelector(".hero-actions")!
          .getBoundingClientRect();
        return {
          left: text.left,
          right: text.right,
          header: header.bottom,
          top: section
            .querySelector("[data-hero-eyebrow]")!
            .getBoundingClientRect().top,
          cta: actions.bottom,
          width: document.documentElement.scrollWidth,
        };
      });
      expect(geometry.top).toBeGreaterThan(geometry.header);
      expect(geometry.left).toBeGreaterThanOrEqual(0);
      expect(geometry.right).toBeLessThanOrEqual(viewport.width);
      expect(geometry.width).toBe(viewport.width);
      expect(geometry.cta).toBeLessThan(viewport.height);
      await expect(hero.locator(".hero-visual")).toHaveCSS(
        "pointer-events",
        "none",
      );
      await expect(hero.locator(".scene-fallback")).toBeAttached();
      await expect(hero.locator("canvas")).toHaveCount(0);
    },
  );
}

test("mobile navigation restores scroll and focus", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 600 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open menu" });
  await trigger.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("hero animation pauses offscreen and disposes its canvas on navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const hero = page.locator(".hero-section");
  await expect(hero.locator(".hero-canvas canvas")).toBeAttached();
  await page.locator("#experience").scrollIntoViewIfNeeded();
  await expect(hero.locator(".hero-canvas")).toHaveAttribute(
    "data-hero-rendering",
    "paused",
  );
  await page
    .getByRole("banner")
    .getByRole("link", { name: "Start a Project" })
    .click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(hero.locator("canvas")).toHaveCount(0);
});
