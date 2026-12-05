import {
  packageSlugs,
  type PackageSlug,
  type PricingPackage,
} from "@/types/pricing";

export function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function displayPrice(item: PricingPackage) {
  if (
    item.approval === "approved" &&
    item.startingPrice !== undefined &&
    Number.isFinite(item.startingPrice) &&
    item.startingPrice > 0
  )
    return formatINR(item.startingPrice);
  return "Custom Pricing";
}

export function getInquiryDestination(slug: string) {
  if (slug === "custom") return "/contact?type=custom";
  if (packageSlugs.includes(slug as PackageSlug))
    return `/contact?package=${slug}`;
  return undefined;
}
