import type { ProcessStep } from "@/types/process";
import { packageSlugs, type PricingPackage } from "@/types/pricing";
import type { FaqEntry } from "@/types/faq";

const unique = (values: readonly (string | number)[]) =>
  new Set(values).size === values.length;

export function validateProcess(steps: readonly ProcessStep[]) {
  return (
    steps.length === 6 &&
    unique(steps.map((step) => step.id)) &&
    unique(steps.map((step) => step.order)) &&
    steps.every(
      (step) =>
        step.id.trim() &&
        step.title.trim() &&
        step.description.trim() &&
        step.deliverables.length,
    ) &&
    steps
      .map((step) => step.number)
      .sort((a, b) => a - b)
      .every((number, index) => number === index + 1)
  );
}

export function validatePricing(items: readonly PricingPackage[]) {
  return (
    unique(items.map((item) => item.id)) &&
    unique(items.map((item) => item.slug)) &&
    items.every(
      (item) =>
        packageSlugs.includes(item.slug) &&
        item.title.trim() &&
        (item.startingPrice === undefined
          ? item.approval !== "approved"
          : Number.isFinite(item.startingPrice) && item.startingPrice > 0),
    )
  );
}

export function validateFaq(entries: readonly FaqEntry[]) {
  return (
    unique(entries.map((entry) => entry.id)) &&
    entries.every(
      (entry) =>
        entry.id.trim() &&
        entry.question.trim() &&
        entry.answer.trim() &&
        (!entry.relatedPackage ||
          packageSlugs.some((slug) => slug === entry.relatedPackage)),
    )
  );
}
