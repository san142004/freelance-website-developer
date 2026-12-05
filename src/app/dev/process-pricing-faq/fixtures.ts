import { publicPricingPackages } from "@/data/pricing";

const provisionalAmounts = {
  starter: 4999,
  business: 9999,
  premium: 19999,
} as const;
// The approved flag below exercises approved formatting with development fixtures only.
export const previewPackages = publicPricingPackages.map((item) => ({
  ...item,
  startingPrice: provisionalAmounts[item.slug],
  approval: "approved" as const,
}));
