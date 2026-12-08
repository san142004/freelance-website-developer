import { expect, test } from "@playwright/test";

const publicRoutes = [
  "/",
  "/about",
  "/services",
  "/projects",
  "/pricing",
  "/contact",
  "/privacy-policy",
] as const;

const viewports = [
  320, 360, 375, 390, 414, 768, 1024, 1280, 1366, 1440, 1920,
] as const;

test("all public routes expose unique metadata, structured data, security headers, and zero errors", async ({
  page,
  request,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const seenTitles = new Set<string>();
  const seenDescriptions = new Set<string>();

  for (const route of publicRoutes) {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });
    page.on("pageerror", (error) => pageErrors.push(error.message));

    const response = await page.goto(route);
    expect(response?.status(), `${route} status`).toBe(200);

    const headers = response?.headers() ?? {};
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["permissions-policy"]).toContain("camera=()");
    expect(headers["content-security-policy"]).toContain("default-src 'self'");

    const title = await page.title();
    expect(title.length).toBeGreaterThan(5);
    expect(seenTitles.has(title), `duplicate title on ${route}`).toBe(false);
    seenTitles.add(title);

    const description = await page
      .locator('meta[name="description"]')
      .getAttribute("content");
    expect(description?.length ?? 0).toBeGreaterThan(20);
    expect(
      seenDescriptions.has(description ?? ""),
      `duplicate description on ${route}`,
    ).toBe(false);
    seenDescriptions.add(description ?? "");

    await expect(
      page.locator('meta[property="og:image"]'),
      `og:image on ${route}`,
    ).toHaveCount(1);
    await expect(
      page.locator('meta[name="twitter:card"]'),
      `twitter:card on ${route}`,
    ).toHaveAttribute("content", "summary_large_image");

    if (route !== "/privacy-policy") {
      expect(
        await page.locator('script[type="application/ld+json"]').count(),
      ).toBeGreaterThan(0);
    } else {
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        "content",
        /noindex/,
      );
    }

    await expect(page.locator("h1")).toHaveCount(1);
    expect(consoleErrors, `console errors on ${route}`).toEqual([]);
    expect(pageErrors, `page errors on ${route}`).toEqual([]);
    page.removeAllListeners("console");
    page.removeAllListeners("pageerror");
  }

  for (const endpoint of [
    "/robots.txt",
    "/sitemap.xml",
    "/manifest.webmanifest",
    "/opengraph-image",
    "/icon",
    "/apple-icon",
  ]) {
    const res = await request.get(endpoint);
    expect(res.status(), `${endpoint} status`).toBe(200);
  }
});

test("all internal links resolve and anchor targets exist", async ({
  page,
  request,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const checkedTargets = new Map<string, number>();
  const anchorsByPath = new Map<string, Set<string>>();

  for (const route of publicRoutes) {
    await page.goto(route);
    const hrefs = await page.evaluate(() =>
      Array.from(document.querySelectorAll("a[href]")).map(
        (anchor) => anchor.getAttribute("href") ?? "",
      ),
    );
    for (const href of hrefs) {
      expect(href.startsWith("javascript:"), `invalid href ${href}`).toBe(
        false,
      );
      if (!href.startsWith("/") && !href.startsWith("#")) continue;
      const url = new URL(href, page.url());
      if (!checkedTargets.has(url.pathname)) {
        const res = await request.get(url.pathname);
        checkedTargets.set(url.pathname, res.status());
      }
      expect(
        checkedTargets.get(url.pathname),
        `broken link ${href} from ${route}`,
      ).toBe(200);
      if (url.hash) {
        const id = decodeURIComponent(url.hash.slice(1));
        if (!anchorsByPath.has(url.pathname)) {
          const targetPage = await page.context().newPage();
          await targetPage.goto(url.pathname);
          const ids = await targetPage.evaluate(() =>
            Array.from(document.querySelectorAll("[id]")).map((el) => el.id),
          );
          anchorsByPath.set(url.pathname, new Set(ids));
          await targetPage.close();
        }
        expect(
          anchorsByPath.get(url.pathname)?.has(id),
          `missing anchor #${id} on ${url.pathname}`,
        ).toBe(true);
      }
    }
  }
});

test("responsive viewports 320px through 1920px have zero horizontal overflow on public pages", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of [
    ...publicRoutes,
    "/projects/royal-regency-suites",
    "/projects/foodiedelight",
  ]) {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    for (const width of viewports) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(
        () =>
          new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          ),
      );
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow, `overflow on ${route} at ${width}px`).toBe(0);
    }
  }
});

test("contact API rejects malformed, unsupported, and oversized requests", async ({
  page,
  request,
}) => {
  await page.goto("/contact");
  const origin = new URL(page.url()).origin;
  const unsupported = await request.post("/api/contact", {
    headers: { "content-type": "text/plain" },
    data: "plain text",
  });
  expect(unsupported.status()).toBe(415);

  const crossOrigin = await request.post("/api/contact", {
    headers: {
      "content-type": "application/json",
      origin: "https://untrusted.example.test",
    },
    data: { name: "Test" },
  });
  expect(crossOrigin.status()).toBe(400);

  const oversized = await request.post("/api/contact", {
    headers: {
      "content-type": "application/json",
      origin,
    },
    data: { description: "x".repeat(25 * 1024) },
  });
  expect(oversized.status()).toBe(413);
});

test("WebGL fallback and scroll indicator work without errors", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      options?: unknown,
    ) {
      if (String(type).includes("webgl")) return null;
      return original.call(
        this,
        type as "2d",
        options as CanvasRenderingContext2DSettings,
      );
    } as typeof HTMLCanvasElement.prototype.getContext;
  });
  await page.goto("/");
  await expect(page.locator("[data-preloader]")).toHaveCount(0);
  await expect(
    page.locator(
      '.hero-visual [data-hero-rendering="fallback"] .scene-fallback',
    ),
  ).toBeAttached();
  await page
    .getByRole("button", { name: "Scroll to introduction marquee" })
    .click();
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(100);
  const heroCtaColors = await page
    .getByRole("main")
    .getByRole("link", { name: "Start a Project" })
    .evaluate((el) => {
      const style = getComputedStyle(el);
      return { color: style.color, backgroundColor: style.backgroundColor };
    });
  expect(heroCtaColors.color).toBe("rgb(8, 8, 8)");
  expect(heroCtaColors.backgroundColor).toBe("rgb(201, 169, 110)");
  await context.close();
});
