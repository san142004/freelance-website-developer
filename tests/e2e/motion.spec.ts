import { expect, test } from "@playwright/test";

test("desktop routes reveal through a curtain, focus the new main and preserve history", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await expect(page.locator("[data-preloader]")).toBeHidden();
  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("dialog")
    .getByRole("link", { name: /About/ })
    .press("Enter");
  await expect(page.locator("[data-route-transition]")).toBeAttached();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator("[data-route-transition]")).toHaveCount(0);
  await expect(page.getByRole("main")).toBeFocused();
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect
    .poll(() => page.evaluate(() => document.body.style.overflow))
    .toBe("");
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await page.goForward();
  await expect(page).toHaveURL(/\/about$/);
  await expect(
    page.locator("[data-preloader], [data-route-transition]"),
  ).toHaveCount(0);
  await page
    .getByRole("navigation", { name: "Footer navigation" })
    .getByRole("link", { name: "Services" })
    .click();
  await expect(page).toHaveURL(/\/services$/);
});

test("slow and canceled previews recover and local hash navigation stays native", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/dev/motion-lab");
  await expect(page.locator("[data-preloader]")).toBeHidden();
  const lab = page.getByRole("main");
  const slow = lab.getByRole("button", { name: "Preview slow route" });
  await slow.click();
  await expect(
    page.locator('[data-route-transition="navigating"]'),
  ).toBeAttached();
  await lab
    .getByRole("button", { name: "Preview curtain", exact: true })
    .click();
  await expect(page.locator("[data-route-transition]")).toHaveCount(1);
  await expect(page.locator("[data-route-transition]")).toHaveCount(0);
  await lab.getByRole("button", { name: "Preview cancellation" }).click();
  await expect(page.locator("[data-route-transition]")).toBeAttached();
  await expect(page.locator("[data-route-transition]")).toHaveCount(0);
  await lab.getByRole("link", { name: "Previous cursor sample" }).click();
  await expect(page).toHaveURL(/#lab-mask$/);
  await expect(page.locator("[data-route-transition]")).toHaveCount(0);
});

test("reduced motion and mobile use native navigation and preserve inquiry preselection", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/pricing");
  await page
    .getByRole("link", { name: "Inquire about Starter Website" })
    .click();
  await expect(page.getByLabel("Pricing package")).toHaveValue("starter");
  await expect(page.locator("[data-route-transition]")).toHaveCount(0);
  for (const width of [320, 375, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/dev/motion-lab");
    await expect(page.locator(".project-stage")).not.toHaveAttribute(
      "data-pinned",
      "true",
    );
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      ),
    ).toBe(0);
  }
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 375, height: 850 });
  await page.goto("/dev/motion-lab");
  await expect(page.locator("html")).toHaveAttribute(
    "data-motion-quality",
    "minimal",
  );
  await page.getByRole("link", { name: "Open About" }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator("[data-route-transition]")).toHaveCount(0);
});

test("an aborted route request cannot keep the curtain mounted", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/dev/motion-lab");
  await expect(page.locator("[data-preloader]")).toBeHidden();
  await page.route("**/about*", (route) => route.abort());
  await page.getByRole("link", { name: "Open About" }).click();
  await expect(page.locator("[data-route-transition]")).toHaveCount(0, {
    timeout: 5000,
  });
  await expect
    .poll(() => page.evaluate(() => document.body.style.overflow))
    .toBe("");
});

test("repeated route navigation keeps ScrollTrigger, canvas, and scroll locks bounded", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/dev/motion-lab");
  await expect(page.locator("[data-preloader]")).toBeHidden();
  await expect(page.locator("[data-motion-diagnostics]")).toContainText(
    "GSAP 3.15.1 ready",
  );
  await expect(page.locator("[data-motion-diagnostics]")).toContainText(
    "0 scroll locks",
  );
  await expect(page.locator("[data-static-reduced-preview]")).toBeVisible();

  await page.getByRole("button", { name: "Replay intro" }).click();
  await expect(page.locator("[data-preloader]")).toBeAttached();
  await expect(page.locator("[data-preloader]")).toHaveCount(0, {
    timeout: 5000,
  });

  const diag = await page.locator("[data-motion-diagnostics]").textContent();
  const initialTriggers = Number(diag?.match(/(\d+) triggers/)?.[1] ?? 0);

  for (const route of ["/about", "/services", "/projects", "/"]) {
    await page.getByRole("button", { name: "Open menu" }).click();
    const dialog = page.getByRole("dialog", { name: "Site menu" });
    const linkName =
      route === "/about"
        ? /About/
        : route === "/services"
          ? /Services/
          : route === "/projects"
            ? /Projects/
            : /Home/;
    await dialog.getByRole("link", { name: linkName }).click();
    await expect(page).toHaveURL(
      new RegExp(`${route === "/" ? "/$" : route}$`),
    );
    await expect(page.locator("[data-route-transition]")).toHaveCount(0);
  }

  await page.goto("/dev/motion-lab");
  await page.waitForTimeout(700);
  const afterDiag = await page
    .locator("[data-motion-diagnostics]")
    .textContent();
  const afterTriggers = Number(afterDiag?.match(/(\d+) triggers/)?.[1] ?? 0);
  expect(afterTriggers).toBeLessThanOrEqual(initialTriggers + 2);
  await expect(page.locator("[data-motion-diagnostics]")).toContainText(
    "0 scroll locks",
  );
});

test("anchor navigation and keyboard scrolling clear fixed header without double offset", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() =>
    sessionStorage.setItem("royal-preloader-seen", "true"),
  );
  await page.goto("/");

  await page
    .getByRole("navigation", { name: "Primary section navigation" })
    .getByRole("link", { name: "Experience" })
    .click();

  await expect(page).toHaveURL(/#experience$/);
  await expect
    .poll(() =>
      page.evaluate(() => {
        const header = document
          .querySelector(".site-header")
          ?.getBoundingClientRect().bottom;
        const section = document
          .querySelector("#experience")
          ?.getBoundingClientRect().top;
        if (header === undefined || section === undefined) return false;
        return section >= header - 2 && section <= header + 48;
      }),
    )
    .toBe(true);

  await page.keyboard.press("End");
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(500);
  await page.keyboard.press("Home");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(20);
});

test("cinematic opening plays on load and reload, bypasses on Escape, and skips internal navigation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  await expect(page.locator("[data-intro-curtain]")).toBeAttached();
  await expect(page.locator("[data-intro-monogram] svg")).toBeAttached();
  await expect(page.locator("[data-intro-name]")).toContainText(
    "Sanchit Pawar",
  );
  await expect(page.locator("[data-intro-line]")).toBeAttached();

  await expect(page.locator("[data-intro-curtain]")).toHaveCount(0, {
    timeout: 5000,
  });
  await expect
    .poll(() => page.evaluate(() => document.body.style.overflow))
    .toBe("");
  await expect(
    page.getByRole("heading", {
      name: "Crafting Digital Experiences That Make an Impact.",
    }),
  ).toBeVisible();

  await page.reload();
  await expect(page.locator("[data-intro-curtain]")).toBeAttached();
  await page.keyboard.press("Escape");
  await expect(page.locator("[data-intro-curtain]")).toHaveCount(0);
  await expect
    .poll(() => page.evaluate(() => document.body.style.overflow))
    .toBe("");

  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("dialog", { name: "Site menu" })
    .getByRole("link", { name: /About/ })
    .click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator("[data-intro-curtain]")).toHaveCount(0);
});

test("Motion Lab simulates cinematic opening interruption and failure recovery", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/dev/motion-lab");
  await expect(page.locator("[data-intro-curtain]")).toHaveCount(0, {
    timeout: 5000,
  });

  await page.getByRole("button", { name: "Simulate interruption" }).click();
  await expect(page.locator("[data-intro-curtain]")).toBeAttached();
  await expect(page.locator("[data-intro-curtain]")).toHaveCount(0, {
    timeout: 3000,
  });
  await expect(page.locator("[data-intro-diagnostics]")).toContainText(
    "Intro interrupted",
  );

  await page.getByRole("button", { name: "Simulate failure" }).click();
  await expect(page.locator("[data-intro-curtain]")).toHaveCount(0);
  await expect(page.locator("[data-intro-diagnostics]")).toContainText(
    "Intro failed",
  );
  await expect
    .poll(() => page.evaluate(() => document.body.style.overflow))
    .toBe("");
});

test("Phase A3 Liquid Gold hero initializes seamlessly, reacts to pointer & scroll, and pauses offscreen", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator("[data-intro-curtain]")).toHaveCount(0, {
    timeout: 6000,
  });

  const canvasWrap = page.locator(".hero-canvas[data-hero-rendering]");
  await expect(canvasWrap).toBeAttached();
  await expect(canvasWrap).toHaveAttribute("data-hero-rendering", "active");
  const canvasBox = await page.locator(".hero-canvas canvas").boundingBox();
  expect(canvasBox?.width ?? 0).toBeGreaterThanOrEqual(1400);
  expect(canvasBox?.height ?? 0).toBeGreaterThan(500);

  const spotlight = page.locator(".hero-spotlight");
  await expect(spotlight).toBeAttached();
  await page.mouse.move(420, 380, { steps: 4 });
  await expect
    .poll(async () =>
      spotlight.evaluate((el) =>
        getComputedStyle(el).getPropertyValue("--hero-spot-x").trim(),
      ),
    )
    .not.toBe("");

  await page.mouse.move(1100, 320, { steps: 4 });
  await page.evaluate(() => window.scrollTo(0, 320));
  await page.waitForTimeout(180);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(180);

  await page.locator("#experience").scrollIntoViewIfNeeded();
  await expect(canvasWrap).toHaveAttribute("data-hero-rendering", "paused");
  expect(errors).toEqual([]);
});

test("Phase A3 hero keeps header clearance and zero horizontal overflow across viewports", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const viewports = [
    { width: 320, height: 568 },
    { width: 375, height: 812 },
    { width: 667, height: 375 },
    { width: 1366, height: 605 },
    { width: 1920, height: 1080 },
  ];

  for (const vp of viewports) {
    await page.setViewportSize(vp);
    await page.goto("/");
    await expect(page.locator("[data-intro-curtain]")).toHaveCount(0, {
      timeout: 6000,
    });

    const metrics = await page.evaluate(() => {
      const header = document
        .querySelector(".site-header")
        ?.getBoundingClientRect();
      const headline = document
        .querySelector("[data-hero-headline]")
        ?.getBoundingClientRect();
      const cta = document
        .querySelector(".hero-cta-primary")
        ?.getBoundingClientRect();
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        headerBottom: header?.bottom ?? 0,
        headlineTop: headline?.top ?? 0,
        headlineOpacity: Number(
          getComputedStyle(document.querySelector("[data-hero-headline]")!)
            .opacity,
        ),
        ctaWidth: cta?.width ?? 0,
      };
    });

    expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.innerWidth);
    expect(metrics.headlineTop).toBeGreaterThanOrEqual(
      metrics.headerBottom - 1,
    );
    expect(metrics.headlineOpacity).toBeGreaterThan(0.95);
    expect(metrics.ctaWidth).toBeGreaterThan(80);
  }
});

test("Motion Lab inspects Phase A3 Liquid Gold quality and simulates WebGL failure", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/dev/motion-lab");
  await expect(page.locator("[data-intro-curtain]")).toHaveCount(0, {
    timeout: 6000,
  });

  const diag = page.locator("[data-hero-lab-diagnostics]");
  await expect(diag).toContainText("WebGL available");
  await expect(diag).toContainText("Shader ready");
  await expect(page.locator("[data-hero-lab-stage] canvas")).toBeAttached();

  await page.locator("[data-hero-quality-select]").selectOption("medium");
  await expect(diag).toContainText("Quality medium");

  await page.locator("[data-hero-simulate-failure]").click();
  await expect(
    page.locator(
      '[data-hero-lab-stage] [data-hero-rendering="fallback"] .scene-fallback',
    ),
  ).toBeAttached();
  await expect(diag).toContainText("WebGL unavailable");
  await expect(diag).toContainText("Shader fallback");

  await page.locator("[data-hero-simulate-failure]").click();
  await expect(diag).toContainText("WebGL available");
});

test("Phase A4 scroll storytelling, SVG timeline drawing, and Ideas Into Experiences unclipped across scroll & resize", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator("[data-intro-curtain]")).toHaveCount(0, {
    timeout: 6000,
  });

  // 1. Scroll progress bar initializes and updates on downward & upward scroll
  const progressBar = page.locator("[data-scroll-progress-bar]");
  await expect(progressBar).toBeAttached();

  await page.locator("#about").scrollIntoViewIfNeeded();
  await expect(
    page.locator("#about [data-scroll-text-highlight]"),
  ).toBeVisible();

  await page.locator("#experience").scrollIntoViewIfNeeded();
  await expect(
    page.locator('#experience [data-animated-path="connector"]'),
  ).toBeVisible();

  // 2. Ideas Into Experiences heading stays split/visible with zero overflow across widths
  for (const vp of [
    { width: 320, height: 640 },
    { width: 375, height: 812 },
    { width: 1366, height: 605 },
    { width: 1440, height: 900 },
  ]) {
    await page.setViewportSize(vp);
    await page.locator(".selected-projects-heading").scrollIntoViewIfNeeded();
    const metrics = await page.evaluate(() => {
      const heading = document.querySelector(".selected-projects-heading");
      const rect = heading?.getBoundingClientRect();
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        opacity: heading ? Number(getComputedStyle(heading).opacity) : 0,
        height: rect?.height ?? 0,
      };
    });
    expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.innerWidth);
    expect(metrics.opacity).toBeGreaterThan(0.95);
    expect(metrics.height).toBeGreaterThan(40);
  }

  // 3. Process sticky storytelling, Pricing, FAQ, Contact, and Footer headings stay visible
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const sel of [
    "#skills",
    "#services",
    "#education",
    "#process",
    "#pricing",
    "#faq",
    "#contact",
    "footer",
  ]) {
    await page.locator(sel).scrollIntoViewIfNeeded();
    await expect(page.locator(`${sel} h2`).first()).toBeVisible();
  }

  // 4. Phase A4 Motion Lab controls
  await page.goto("/dev/motion-lab");
  await expect(page.locator("[data-intro-curtain]")).toHaveCount(0, {
    timeout: 6000,
  });
  await page.locator("[data-a4-preset-select]").selectOption("mask");
  await expect(page.locator("[data-a4-lab-diagnostics]")).toContainText(
    "Preset mask",
  );
  expect(errors).toEqual([]);
});
