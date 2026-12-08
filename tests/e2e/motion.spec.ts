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
