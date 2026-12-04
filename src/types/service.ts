export const serviceIcons = [
  "globe",
  "shopping-bag",
  "layout-template",
  "palette",
  "code-xml",
  "settings",
] as const;

export type ServiceIcon = (typeof serviceIcons)[number];
export type ServicePublicationStatus = "published" | "draft";

export type FreelanceService = {
  id: string;
  slug: string;
  order: number;
  number: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  description: string;
  icon: ServiceIcon;
  previewImage: string;
  imageAlt: string;
  suitableFor: string[];
  deliverables: string[];
  technologies: string[];
  scopeNote?: string;
  ctaLabel: string;
  publicationStatus: ServicePublicationStatus;
};
