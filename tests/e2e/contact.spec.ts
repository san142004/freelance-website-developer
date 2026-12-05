import { expect, test } from "@playwright/test";

test("public contact routes, header, hero and footer use valid destinations", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("#contact")).toBeVisible();
  await expect(
    page.getByRole("banner").getByRole("link", { name: "Start a Project" }),
  ).toHaveAttribute("href", "/contact");
  await page
    .getByRole("main")
    .getByRole("link", { name: "Start a Project" })
    .click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    /Starts With a Conversation/,
  );
  await expect(
    page.getByRole("button", { name: "Send Project Inquiry" }),
  ).toBeDisabled();
  await page
    .getByRole("contentinfo")
    .getByRole("link", { name: "Privacy Policy" })
    .click();
  await expect(page).toHaveURL(/\/privacy-policy$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Privacy Policy",
  );
  await page.getByRole("link", { name: "Back to top" }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("service and pricing inquiries preselect eligible options", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/services");
  const link = page
    .getByRole("link", { name: /Inquire about Business/i })
    .last();
  await link.click();
  await expect(page.getByLabel("Project type")).toHaveValue(
    "business-websites",
  );
  await page.goto("/pricing");
  await page
    .getByRole("link", { name: "Inquire about Starter Website" })
    .click();
  await expect(page.getByLabel("Pricing package")).toHaveValue("starter");
  await page.goto("/contact?service=unknown&package=invalid&type=custom");
  await expect(page.getByLabel("Project type")).toHaveValue("");
  await expect(page.getByLabel("Pricing package")).toHaveValue("");
  await expect(page.getByLabel("Estimated budget")).toHaveValue("custom-quote");
});

test("development form validates, prevents repeated submissions and announces preview success", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/dev/contact-footer");
  await page.getByRole("button", { name: "Empty form", exact: true }).click();
  await page.getByRole("button", { name: "Send Project Inquiry" }).click();
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  await page.getByLabel("Email address").fill("invalid");
  await page.getByRole("button", { name: "Send Project Inquiry" }).click();
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();
  await page.getByRole("button", { name: "Accepted", exact: true }).click();
  await page.getByRole("button", { name: "Send Project Inquiry" }).click();
  await expect(
    page.getByRole("button", { name: "Sending inquiry…" }),
  ).toBeDisabled();
  await expect(page.getByText("Reference DEV-PREVIEW")).toBeVisible();
  await expect(page.locator(".contact-success-mark")).toBeVisible();
});

test("recoverable and rate limited states preserve entries and fit supported widths", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/dev/contact-footer");
  for (const width of [320, 375, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      ),
    ).toBe(0);
  }
  await page
    .getByRole("button", { name: "Recoverable error", exact: true })
    .click();
  await page.getByRole("button", { name: "Send Project Inquiry" }).click();
  await expect(page.getByText(/provider unavailable/)).toBeVisible();
  await expect(page.getByLabel("Full name")).toHaveValue("Preview Visitor");
  await page.getByRole("button", { name: "Rate limited", exact: true }).click();
  await page.getByRole("button", { name: "Send Project Inquiry" }).click();
  await expect(
    page.getByRole("button", { name: "Please wait before retrying" }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "Unavailable", exact: true }).click();
  await expect(
    page.getByText("Online inquiries are currently unavailable."),
  ).toBeVisible();
  expect(errors).toEqual([]);
});
