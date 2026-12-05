export const projectCategories = [
  "Luxury Hospitality Website",
  "E-commerce Web Application",
  "Business Websites",
  "E-commerce",
  "Web Applications",
  "Interactive 3D",
  "Creative Experiences",
] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  source?: string;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  shortTitle?: string;
  subtitle?: string;
  description: string;
  detail?: string;
  category: ProjectCategory;
  tags?: readonly string[];
  engagement:
    | "Personal Project"
    | "Freelance Client"
    | "Internship Contribution"
    | "Collaborative Project"
    | "Concept Project";
  role?: string;
  contribution?: string;
  status: "Complete" | "In Development" | "Concept";
  publication: "draft" | "published";
  featured?: boolean;
  order: number;
  cover?: ProjectImage;
  desktop?: readonly ProjectImage[];
  mobile?: readonly ProjectImage[];
  gallery?: readonly ProjectImage[];
  demoVideo?: {
    src: string;
    captions: string;
    label: string;
    verified: boolean;
  };
  mockup?: "browser" | "laptop" | "mobile" | "raw" | "composition";
  overview?: string;
  objectives?: readonly string[];
  problem?: string;
  approach?: string;
  scope?: string;
  architecture?: string;
  features?: readonly {
    title: string;
    description: string;
    image?: ProjectImage;
    technicalNote?: string;
  }[];
  technologies?: readonly {
    name: string;
    category: string;
    description?: string;
  }[];
  challenges?: string;
  outcomes?: readonly string[];
  lessons?: string;
  date?: string;
  duration?: string;
  client?: string;
  links?: Partial<
    Record<"live" | "repository" | "demo", { url: string; verified: boolean }>
  >;
  metadata?: { title?: string; description?: string; image?: ProjectImage };
  publicationNotes?: string;
};
