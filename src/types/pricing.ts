export const packageSlugs = ["starter", "business", "premium"] as const;
export type PackageSlug = (typeof packageSlugs)[number];
export type FeatureStatus =
  "Included" | "Optional" | "Not included" | "Subject to quotation";
export type PricingFeature = { label: string; status: FeatureStatus };
export type PricingPackage = {
  id: string;
  slug: PackageSlug;
  order: number;
  title: string;
  description: string;
  currency: "INR";
  startingPrice?: number;
  approval: "unapproved" | "approved";
  publication: "published" | "draft";
  featured?: boolean;
  audience: string;
  pageScope: string;
  functionality: string;
  revisions: string;
  support: string;
  hosting: string;
  domain: string;
  thirdParty: string;
  cta: string;
  features: Readonly<Record<string, PricingFeature>>;
};
