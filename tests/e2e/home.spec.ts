import { expect, test } from "@playwright/test";

test("homepage renders and has no horizontal overflow", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "Crafting Digital Experiences That Make an Impact.",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Skip to main content" }),
  ).toBeAttached();
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
  );
  expect(overflow).toBe(false);
});

test("public marquees animate automatically without standalone motion controls", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(
      page.getByRole("button", { name: /^(pause|play)\b/i }),
    ).toHaveCount(0);

    const marquees = [
      { section: "#intro-marquee", track: ".intro-marquee-track" },
      {
        section: ".technology-marquee",
        track: ".technology-marquee-track",
      },
    ];
    for (const { section, track } of marquees) {
      await page.locator(section).scrollIntoViewIfNeeded();
      await expect(page.locator(track)).toHaveCSS(
        "animation-play-state",
        "running",
      );
    }
  }
});

test("design system preview renders", async ({ page }) => {
  await page.goto("/dev/design-system");
  await expect(
    page.getByRole("heading", { name: /Royal Design System/i }),
  ).toBeVisible();
});

test("unknown routes return 404", async ({ page }) => {
  const response = await page.goto("/a-route-that-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: "Page not found." }),
  ).toBeVisible();
});

test("responsive layouts avoid horizontal overflow", async ({ page }) => {
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
  }
});

test("skip link is keyboard reachable", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to main content" }),
  ).toBeFocused();
});

test("fullscreen menu opens, closes, and restores focus", async ({ page }) => {
  await page.goto("/");
  await page.waitForTimeout(1500);
  const trigger = page.getByRole("button", { name: "Open menu" });
  await trigger.click();
  await expect(page.getByRole("dialog", { name: "Site menu" })).toBeVisible();
  await expect(
    page
      .getByRole("dialog", { name: "Site menu" })
      .getByRole("button", { name: "Close menu" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Site menu" })).toBeHidden();
  await expect(
    page.getByRole("banner").getByRole("button", { name: "Open menu" }),
  ).toBeFocused();
});

test("animation preview is available in development", async ({ page }) => {
  await page.goto("/dev/animations");
  await expect(
    page.getByRole("heading", { name: "Royal Motion Foundation" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Replay preloader" }),
  ).toBeVisible();
});

test("mobile navigation remains within the viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/");
  await page.waitForTimeout(1500);
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("dialog", { name: "Site menu" })).toBeVisible();
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
  );
  expect(overflow).toBe(false);
});

test("reduced motion removes smooth scrolling effects", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "Crafting Digital Experiences That Make an Impact.",
    }),
  ).toBeVisible();
  await expect(page.locator("[data-preloader]")).toHaveCount(0);
});

test("Phase 3 homepage hero and marquee are visible", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "Crafting Digital Experiences That Make an Impact.",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("main").getByRole("link", { name: "Start a Project" }),
  ).toBeVisible();
  await expect(
    page.getByRole("region", { name: "Areas of expertise" }),
  ).toBeAttached();
});

test("hero preview is available in development", async ({ page }) => {
  await page.goto("/dev/hero");
  await expect(page.getByText("Hero diagnostics")).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Crafting Digital Experiences That Make an Impact.",
    }),
  ).toBeVisible();
});

test("homepage includes Sanchit Pawar Experience, Education, Projects, and Skills", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /Beyond the Code/i }),
  ).toBeAttached();
  await expect(
    page.getByRole("heading", { name: "Powered by Technology." }),
  ).toBeAttached();
  await expect(page.locator("#experience")).toBeAttached();
  await expect(
    page.getByRole("heading", { name: "Frontend Developer Intern" }),
  ).toBeAttached();
  await expect(
    page.getByText("BrightWave Software", { exact: true }),
  ).toBeAttached();
  await expect(page.locator("#education")).toBeAttached();
  await expect(
    page.getByText("B.Sc. in Information Technology"),
  ).toBeAttached();
  await expect(page.getByText("Currently learning").first()).toBeAttached();
  await expect(
    page.getByRole("heading", {
      name: "Royal Regency Suites — Dubai Marina",
    }),
  ).toBeAttached();
  await expect(
    page.getByRole("heading", {
      name: "FoodieDelight — Food Ordering Platform",
    }),
  ).toBeAttached();
  await expect(page.getByRole("link", { name: /LinkedIn/i })).toHaveCount(0);
});

test("dedicated About page and navigation work", async ({ page }) => {
  await page.goto("/about");
  await expect(
    page.getByRole("heading", { name: /Creative development/i }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Developer values." }),
  ).toBeAttached();
});

test("About Skills preview is available in development", async ({ page }) => {
  await page.goto("/dev/about-skills");
  await expect(
    page.getByRole("button", { name: "Replay image reveal" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /Beyond the Code/i }),
  ).toBeAttached();
});
