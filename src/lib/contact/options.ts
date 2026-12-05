import { publishedServices } from "@/data/services";
import { publicPricingPackages } from "@/data/pricing";
export type InquiryOption = { value: string; label: string };
export type InquirySelection = {
  service?: string;
  package?: string;
  type?: "custom";
};
export type InquirySource = "home" | "contact";

export const serviceOptions = [
  ...publishedServices.map(({ slug, title }) => ({
    value: slug,
    label: title,
  })),
  { value: "other", label: "Other" },
];
export const packageOptions = publicPricingPackages.map(({ slug, title }) => ({
  value: slug,
  label: title,
}));
export const budgetOptions = [
  { value: "below-5k", label: "Below INR 5,000" },
  { value: "5k-10k", label: "INR 5,000–10,000" },
  { value: "10k-25k", label: "INR 10,000–25,000" },
  { value: "25k-50k", label: "INR 25,000–50,000" },
  { value: "50k-plus", label: "INR 50,000 and above" },
  { value: "custom-quote", label: "Need a custom quotation" },
];
export const timelineOptions = [
  { value: "one-week", label: "Within one week" },
  { value: "two-four-weeks", label: "Two to four weeks" },
  { value: "one-two-months", label: "One to two months" },
  { value: "flexible", label: "Flexible" },
  { value: "discuss", label: "Need to discuss" },
];
const aliases: Readonly<Record<string, string>> = {
  "business-website": "business-websites",
  frontend: "frontend-development",
  react: "react-nextjs-applications",
  fullstack: "fullstack-web-applications",
  redesign: "responsive-redesign",
  "3d": "interactive-3d-experiences",
};
export const optionLabel = (list: readonly InquiryOption[], value: string) =>
  list.find((option) => option.value === value)?.label;

export function getInquirySelection(
  params: Record<string, string | string[] | undefined>,
): InquirySelection {
  const service =
    typeof params.service === "string"
      ? Object.hasOwn(aliases, params.service)
        ? aliases[params.service]
        : params.service
      : "";
  return {
    service: optionLabel(serviceOptions, service) ? service : undefined,
    package:
      typeof params.package === "string" &&
      optionLabel(packageOptions, params.package)
        ? params.package
        : undefined,
    type: params.type === "custom" ? "custom" : undefined,
  };
}
