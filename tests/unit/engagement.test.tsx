import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { processSteps } from "@/data/process";
import { publicPricingPackages } from "@/data/pricing";
import { publishedFaq } from "@/data/faq";
import {
  validateProcess,
  validatePricing,
  validateFaq,
} from "@/lib/engagement-validation";
import { displayPrice, formatINR, getInquiryDestination } from "@/lib/pricing";
import { ProcessStep } from "@/components/process/process-step";
import { PricingCard } from "@/components/pricing/pricing-card";
import { PricingComparison } from "@/components/pricing/pricing-comparison";
import { FaqFilter } from "@/components/faq/faq-filter";

it("validates catalogs and rejects duplicate entries", () => {
  expect(validateProcess(processSteps)).toBe(true);
  expect(validateProcess([...processSteps.slice(0, 5), processSteps[0]])).toBe(
    false,
  );
  expect(validatePricing(publicPricingPackages)).toBe(true);
  expect(
    validatePricing([...publicPricingPackages, publicPricingPackages[0]]),
  ).toBe(false);
  expect(validateFaq(publishedFaq)).toBe(true);
  expect(validateFaq([...publishedFaq, publishedFaq[0]])).toBe(false);
});

it("renders a semantic process step with its deliverable", () => {
  render(
    <ol>
      <ProcessStep step={processSteps[0]} />
    </ol>,
  );
  expect(
    screen.getByRole("heading", { name: "Discovery and Requirements" }),
  ).toBeVisible();
  expect(screen.getByText("Requirements and initial scope")).toBeVisible();
});

it("formats approved amounts in INR and hides unapproved amounts", () => {
  const item = { ...publicPricingPackages[0], startingPrice: 123456 };
  expect(displayPrice(item)).toBe("Custom Pricing");
  expect(formatINR(123456)).toBe("₹1,23,456");
  render(
    <>
      <PricingCard item={item} />
      <PricingCard
        item={{
          ...publicPricingPackages[1],
          startingPrice: 123456,
          approval: "approved",
        }}
      />
    </>,
  );
  expect(screen.getByText("Custom Pricing")).toBeVisible();
  expect(screen.getByText("₹1,23,456")).toBeVisible();
  expect(screen.getByText("Featured Package")).toBeVisible();
});

it("shares package scope between cards and comparison and validates future destinations", () => {
  const starter = publicPricingPackages[0];
  render(
    <>
      <PricingCard compact item={starter} />
      <PricingComparison items={publicPricingPackages} />
    </>,
  );
  expect(
    screen.getByRole("link", { name: "Review package scope" }),
  ).toHaveAttribute("href", "/pricing#starter");
  expect(
    screen.getByRole("table", { name: "Compare package scope" }),
  ).toBeVisible();
  expect(screen.getAllByText(starter.pageScope)).toHaveLength(2);
  expect(getInquiryDestination("starter")).toBe("/contact?package=starter");
  expect(getInquiryDestination("custom")).toBe("/contact?type=custom");
  expect(getInquiryDestination("../missing")).toBeUndefined();
});

it("filters published FAQs and toggles linked accessible panels", async () => {
  const user = userEvent.setup();
  render(<FaqFilter entries={publishedFaq} />);
  const button = screen.getByRole("button", {
    name: "How much does a website cost?",
  });
  expect(button).toHaveAttribute("aria-expanded", "true");
  const panel = screen.getByRole("region", {
    name: "How much does a website cost?",
  });
  expect(button).toHaveAttribute("aria-controls", panel.id);
  await user.click(button);
  expect(button).toHaveAttribute("aria-expanded", "false");
  await user.click(screen.getByRole("button", { name: /^Development$/ }));
  expect(button).not.toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Will my website be mobile-friendly?" }),
  ).toHaveAttribute("aria-expanded", "true");
});
