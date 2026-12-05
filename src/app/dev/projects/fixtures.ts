import type { Project } from "@/types/project";

const base = {
  description: "Development sample for reviewing the portfolio layout.",
  overview:
    "This sample exercises the case study layout with explicitly labeled screenshot slots.",
  contribution: "Preview content for interface testing.",
  role: "Development sample",
  engagement: "Concept Project",
  status: "Concept",
  publication: "published",
  featured: true,
  technologies: [
    {
      name: "CSS",
      category: "frontend",
      description: "Styles the preview presentation.",
    },
  ],
  tags: ["CSS"],
  features: [
    {
      title: "Responsive presentation",
      description: "Review the screenshot slots at desktop and mobile widths.",
    },
  ],
} satisfies Partial<Project>;

export const projectSamples: readonly Project[] = [
  {
    ...base,
    id: "editorial-sample",
    slug: "editorial-sample",
    title: "Editorial Layout Sample",
    category: "Business Websites",
    mockup: "browser",
    order: 1,
  },
  {
    ...base,
    id: "application-sample",
    slug: "application-sample",
    title: "Application Layout Sample",
    category: "Web Applications",
    mockup: "laptop",
    order: 2,
  },
  {
    ...base,
    id: "mobile-sample",
    slug: "mobile-sample",
    title: "Mobile Layout Sample",
    category: "Creative Experiences",
    mockup: "mobile",
    order: 3,
  },
];

export const draftSample: Project = {
  ...base,
  id: "draft-sample",
  slug: "draft-sample",
  title: "Draft Layout Sample",
  category: "Creative Experiences",
  publication: "draft",
  order: 4,
};
