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
  const dialog = page.getByRole("dialog", { name: "Site menu" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("link").first().focus();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("radio", { name: "Standard" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("link").first()).toBeFocused();
  await expect(
    dialog.getByRole("button", { name: "Close menu" }),
  ).toBeVisible();
  await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Site menu" })).toBeHidden();
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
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

test("motion lab exposes live diagnostics and reduced-motion fallbacks", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/dev/motion-lab");
  await expect(
    page.getByRole("heading", { name: "Scroll-triggered primitives" }),
  ).toBeVisible();
  await expect(page.locator("[data-scroll-reveal]")).toContainText(
    "Content stays readable without motion.",
  );
  await expect(page.locator("[data-stagger-reveal] li")).toHaveCount(3);
  await expect(page.locator("[data-scroll-scrub-bar]")).toHaveAttribute(
    "data-static",
    "true",
  );
  await expect(page.locator("[data-motion-diagnostics]")).toContainText(
    "native scroll",
  );
  await expect(page.locator("[data-motion-diagnostics]")).toContainText(
    "system reduced",
  );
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

test("global motion preference persists and system reduced motion takes priority", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const dialog = page.getByRole("dialog", { name: "Site menu" });
  await dialog.getByRole("radio", { name: "Off" }).check();
  await expect(page.locator("html")).toHaveAttribute(
    "data-motion-preference",
    "off",
  );
  await expect(page.locator("html")).toHaveAttribute(
    "data-motion-quality",
    "reduced",
  );
  await expect(page.locator(".intro-marquee-track")).toHaveClass(/is-paused/);

  await page.reload();
  await page.getByRole("button", { name: "Open menu" }).click();
  const reopened = page.getByRole("dialog", { name: "Site menu" });
  await expect(reopened.getByRole("radio", { name: "Off" })).toBeChecked();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await reopened.getByRole("radio", { name: "Standard" }).check();
  await expect(page.locator("html")).toHaveAttribute(
    "data-motion-preference",
    "standard",
  );
  await expect(page.locator("html")).toHaveAttribute(
    "data-motion-quality",
    "reduced",
  );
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
