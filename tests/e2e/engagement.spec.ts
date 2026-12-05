import { expect, test } from "@playwright/test";

test("homepage process animates and Pricing is reachable through the menu", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await expect(page.locator("[data-preloader]")).toBeHidden();
  const process = page.locator("#process");
  await expect(process.locator("[data-process-step]")).toHaveCount(6);
  const timeline = process.locator(".process-timeline");
  await expect(timeline).toHaveAttribute("data-process-animated", "true");
  await process.locator("[data-process-step]").nth(3).scrollIntoViewIfNeeded();
  await expect
    .poll(async () =>
      Number(await process.locator("[data-process-current]").textContent()),
    )
    .toBeGreaterThan(1);
  await expect(
    page.locator("#pricing").getByText("Custom Pricing", { exact: true }),
  ).toHaveCount(3);
  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("dialog")
    .getByRole("link", { name: /Pricing/ })
    .click();
  await expect(page).toHaveURL(/\/pricing$/);
  await expect(
    page.getByRole("table", { name: "Compare package scope" }),
  ).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    /Transparent Investment/,
  );
});

test("FAQ supports keyboard toggling and filters without leaving stale panels", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const faq = page.locator("#faq");
  const question = faq.getByRole("button", {
    name: "How much does a website cost?",
  });
  await question.focus();
  await question.press("Enter");
  await expect(question).toHaveAttribute("aria-expanded", "false");
  await question.press("Space");
  await question.press("Enter");
  await question.press("Enter");
  await expect(question).toHaveAttribute("aria-expanded", "true");
  await faq.getByRole("button", { name: "Development", exact: true }).click();
  await expect(question).toHaveCount(0);
  await expect(
    faq.getByRole("button", { name: "Will my website be mobile-friendly?" }),
  ).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator(".process-timeline")).not.toHaveAttribute(
    "data-process-animated",
    "true",
  );
});

test("provisional amounts stay in the development preview and layouts fit", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 375, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const response = await page.goto("/pricing");
    expect(await response?.text()).not.toMatch(
      /(?:4999|9999|19999|₹(?:4,999|9,999|19,999))/,
    );
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      ),
    ).toBe(0);
  }
  await page.goto("/dev/process-pricing-faq");
  await expect(
    page.locator(".pricing-price").filter({ hasText: "₹4,999" }),
  ).toBeVisible();
  await expect(
    page.locator(".pricing-price").filter({ hasText: "₹9,999" }),
  ).toBeVisible();
  await expect(
    page.locator(".pricing-price").filter({ hasText: "₹19,999" }),
  ).toBeVisible();
  await expect(
    page.locator("#static-process .process-timeline"),
  ).not.toHaveAttribute("data-process-animated", "true");
  expect(errors).toEqual([]);
});
