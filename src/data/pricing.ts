import type { FeatureStatus, PricingPackage } from "@/types/pricing";

export const comparisonRows = [
  ["responsive", "Responsive layouts"],
  ["design", "Custom UI/UX"],
  ["seo", "Basic SEO metadata"],
  ["contact", "Contact integration"],
  ["motion", "Creative animation"],
  ["three", "Interactive 3D"],
  ["backend", "Backend, database and API"],
  ["commerce", "E-commerce"],
  ["deployment", "Deployment assistance"],
] as const;

function features(statuses: readonly FeatureStatus[]) {
  return Object.fromEntries(
    comparisonRows.map(([id, label], index) => [
      id,
      { label, status: statuses[index] },
    ]),
  );
}
const terms = {
  currency: "INR",
  approval: "unapproved",
  publication: "published",
  revisions: "Revision rounds are agreed in the proposal.",
  support: "Handover and support are defined in the proposal.",
  hosting: "Paid hosting is separate.",
  domain: "Domain registration and renewal are separate.",
  thirdParty: "Third-party fees are itemised when applicable.",
  cta: "Review package scope",
} as const;

export const pricingPackages: readonly PricingPackage[] = [
  {
    ...terms,
    id: "starter",
    slug: "starter",
    order: 1,
    title: "Starter Website",
    description:
      "A focused web presence for individuals and local service businesses.",
    audience: "Individuals and small service businesses",
    pageScope: "Typically 1–3 pages",
    functionality: "Content-led pages with a straightforward contact option.",
    features: features([
      "Included",
      "Optional",
      "Included",
      "Included",
      "Optional",
      "Not included",
      "Not included",
      "Not included",
      "Included",
    ]),
  },
  {
    ...terms,
    id: "business",
    slug: "business",
    order: 2,
    title: "Business Website",
    description:
      "A broader site with a custom visual direction and room for service content.",
    audience: "Growing businesses and professional teams",
    pageScope: "Typically 5–7 pages",
    functionality:
      "Custom layouts, selected motion and scoped contact functionality.",
    featured: true,
    features: features([
      "Included",
      "Included",
      "Included",
      "Included",
      "Optional",
      "Subject to quotation",
      "Subject to quotation",
      "Subject to quotation",
      "Included",
    ]),
  },
  {
    ...terms,
    id: "premium",
    slug: "premium",
    order: 3,
    title: "Custom Premium Website",
    description:
      "A bespoke website or application shaped around an agreed technical brief.",
    audience: "Interactive portfolios, businesses and web applications",
    pageScope: "Defined in the proposal",
    functionality:
      "Advanced animation and custom functionality are quoted separately against the brief.",
    features: features([
      "Included",
      "Included",
      "Included",
      "Optional",
      "Subject to quotation",
      "Subject to quotation",
      "Subject to quotation",
      "Subject to quotation",
      "Included",
    ]),
  },
];

export const pricingAddOns = [
  "Advanced GSAP animations",
  "Interactive Three.js experiences",
  "Additional pages",
  "E-commerce",
  "Custom backend",
  "API integration",
  "Administration dashboards",
  "Website maintenance",
  "Content updates",
];
export const publicPricingPackages = pricingPackages
  .filter((item) => item.publication === "published")
  .sort((a, b) => a.order - b.order);
