import { expect, test } from "@playwright/test";

test("homepage showcases projects and exposes the public projects index", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/");
  await page.getByRole("link", { name: "Explore My Work" }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(
    page.getByRole("heading", { name: "Ideas Into Experiences" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "View All Projects" }).click();
  await expect(
    page.getByRole("heading", { name: "Selected Work" }),
  ).toBeVisible();
  await expect(page).toHaveTitle("Selected Work | Royal Portfolio");
  expect(errors).toEqual([]);
});

test("unknown and unpublished projects return 404", async ({ page }) => {
  for (const slug of [
    "unknown-case-study",
    "draft-sample",
    "__placeholder__",
  ]) {
    expect((await page.goto(`/projects/${slug}`))?.status()).toBe(404);
  }
});

test("development sample supports filters, direct case study navigation and gallery", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/dev/projects");
  const collection = page.getByRole("region", { name: "Project collection" });
  const category = collection.getByRole("button", { name: "Web Applications" });
  await category.click();
  await expect(category).toHaveAttribute("aria-pressed", "true");
  await expect(
    collection.getByRole("heading", { name: "Application Layout Sample" }),
  ).toBeVisible();
  await expect(
    collection.getByRole("heading", { name: "Editorial Layout Sample" }),
  ).toHaveCount(0);
  await collection
    .getByRole("link", { name: "View Case Study", exact: true })
    .click();
  await expect(page).toHaveURL(/\/dev\/projects\/application-sample$/);
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Application Layout Sample",
  );
  await expect(
    page.getByRole("heading", { name: "Project Gallery" }),
  ).toBeVisible();
  await expect(page.getByText("Mobile screenshot slot")).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Previous Project/ }),
  ).toHaveAttribute("href", "/dev/projects/editorial-sample");
  await page.getByRole("link", { name: /Next Project/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Mobile Layout Sample",
  );
});

test("showcase pins for fine pointers, follows focus and clears project cursor on navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/dev/projects");
  await expect(page.locator("[data-preloader]")).toBeHidden();
  const stage = page.locator("#projects .project-stage");
  await expect(stage).toHaveAttribute("data-pinned", "true");
  const second = stage.getByRole("link", {
    name: "View case study for Application Layout Sample",
  });
  await second.focus();
  await expect(second).toBeInViewport();
  await second.hover();
  await expect(page.locator("[data-project-active]")).toHaveCount(1);
  await second.press("Enter");
  await expect(page).toHaveURL(/application-sample$/);
  await expect(page.locator("[data-project-active]")).toHaveCount(0);
});

test("layout stacks on small screens and in reduced-motion mode", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 375, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/dev/projects");
    await expect(page.locator("#projects .project-stage")).not.toHaveAttribute(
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
  await page.setViewportSize({ width: 375, height: 900 });
  await expect(page.locator("#projects .project-stage")).not.toHaveAttribute(
    "data-pinned",
    "true",
  );
  await expect(
    page.locator("#projects .project-track > li").last(),
  ).toBeVisible();
});
