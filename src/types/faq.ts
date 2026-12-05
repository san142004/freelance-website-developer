export type FaqCategory =
  | "General"
  | "Pricing"
  | "Development"
  | "Hosting and Deployment"
  | "Support"
  | "Creative Animations";
export type FaqEntry = {
  id: string;
  question: string;
  answer: string;
  category: FaqCategory;
  order: number;
  featured?: boolean;
  publication: "published" | "draft";
  relatedPackage?: string;
  relatedService?: string;
};
