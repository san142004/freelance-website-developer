import { expect, test } from "@playwright/test";

test("homepage services section and Services navigation destination work", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("#services")).toBeAttached();
  await page.getByRole("button", { name: "Open menu" }).click();
  const servicesLink = page
    .getByRole("dialog")
    .getByRole("link", { name: /Services/ });
  await expect(servicesLink).toHaveAttribute("href", "/services");
  await page.keyboard.press("Escape");
});

test("service accordion updates accessible state and service anchors resolve", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/services");
  await expect(page.locator("[data-preloader]")).toHaveCount(0);
  const accordion = page.locator(".services-overview-section");
  const frontend = accordion.getByRole("button", {
    name: /Frontend Website Development/,
  });
  const reactApps = accordion.getByRole("button", {
    name: /React.js and Next.js Applications/,
  });
  await reactApps.click();
  await expect(reactApps).toHaveAttribute("aria-expanded", "true");
  await expect(frontend).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#react-nextjs-applications")).toBeAttached();
  await expect(
    accordion
      .getByRole("region", { name: /React.js and Next.js Applications/ })
      .getByRole("link", { name: /Explore this service/ }),
  ).toHaveAttribute("href", "/services#react-nextjs-applications");
  await reactApps.focus();
  await page.keyboard.press("Enter");
  await expect(reactApps).toHaveAttribute("aria-expanded", "false");
  expect(errors).toEqual([]);
  await page.keyboard.press("Space");
  await expect(reactApps).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Enter");
  await expect(reactApps).toHaveAttribute("aria-expanded", "false");
});

test("mobile service presentation has inline previews and no horizontal overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/services");
  const trigger = page
    .getByRole("button", { name: /Frontend Website Development/ })
    .first();
  await trigger.click();
  await expect(
    page.locator(".service-inline-preview img").first(),
  ).toBeAttached();
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
  );
  expect(overflow).toBe(false);
});

test("services development preview is available", async ({ page }) => {
  await page.goto("/dev/services");
  await expect(
    page.getByRole("heading", { name: "Service interactions" }),
  ).toBeVisible();
  const replay = page.getByRole("button", { name: /Replay line motion/ });
  await expect(replay).toBeVisible();
  await replay.click();
  await page.locator(".dev-fallback-sample").scrollIntoViewIfNeeded();
  await expect(
    page.getByRole("img", {
      name: "Abstract concept preview for Fallback preview",
    }),
  ).toBeVisible();
});

test("captures Phase 5 visual checkpoints", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await expect(page.locator("[data-preloader]")).toHaveCount(0);
  await page.locator("#services").screenshot({
    path: "artifacts/phase5/home-services-desktop.png",
  });
  const firstRow = page
    .locator("#services")
    .getByRole("button", { name: /Frontend Website Development/ });
  await firstRow.hover();
  await expect(page.locator("#services .service-hover-preview")).toBeVisible();
  await page.locator("#services").screenshot({
    path: "artifacts/phase5/home-services-hover-preview.png",
  });

  await page.goto("/services");
  await expect(page.locator("[data-preloader]")).toHaveCount(0);
  await page.locator(".services-overview-section").screenshot({
    path: "artifacts/phase5/services-accordion-expanded.png",
  });
  await page.screenshot({
    path: "artifacts/phase5/services-page-desktop.png",
    fullPage: true,
  });

  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/services");
  await expect(page.locator("[data-preloader]")).toHaveCount(0);
  await page.locator(".services-overview-section").screenshot({
    path: "artifacts/phase5/services-tablet.png",
  });

  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/services");
  await expect(page.locator("[data-preloader]")).toHaveCount(0);
  await page.screenshot({
    path: "artifacts/phase5/services-mobile.png",
    fullPage: true,
  });

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("[data-preloader]")).toHaveCount(0);
  const mobileServiceRow = page
    .locator("#services")
    .getByRole("button", { name: /Frontend Website Development/ });
  const mobileBox = await mobileServiceRow.boundingBox();
  if (!mobileBox) throw new Error("The mobile service row was not laid out.");
  await page.mouse.move(mobileBox.x + 40, mobileBox.y + mobileBox.height / 2);
  await expect(page.locator("#services .service-hover-preview")).toBeHidden();
  await page.locator("#services").screenshot({
    path: "artifacts/phase5/services-reduced-motion.png",
  });

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/dev/services");
  await expect(page.locator("[data-preloader]")).toHaveCount(0);
  await page.screenshot({
    path: "artifacts/phase5/services-development-preview.png",
    fullPage: true,
  });
});

test("Services page fits the required responsive widths", async ({ page }) => {
  await page.goto("/services");
  for (const width of [320, 375, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth,
    );
    expect(overflow, `unexpected overflow at ${width}px`).toBe(false);
  }
});

test("homepage hydrates without browser errors", async ({ page }) => {
  const errors: string[] = [];
  const monitor = (target: typeof page) => {
    target.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    target.on("pageerror", (error) => errors.push(error.message));
  };
  monitor(page);
  await page.goto("/");
  await expect(page.locator("[data-preloader]")).toHaveCount(0);
  expect(errors).toEqual([]);
});
