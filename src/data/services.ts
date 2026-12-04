import type { FreelanceService } from "@/types/service";

export const services = [
  {
    id: "business-websites",
    slug: "business-websites",
    order: 1,
    number: "01",
    title: "Business Website Development",
    shortTitle: "Business websites",
    shortDescription:
      "Professional, responsive websites designed to establish a strong digital presence for modern businesses.",
    description:
      "A clear, considered website gives people a useful place to understand your business, explore your services, and find the details they need.",
    icon: "globe",
    previewImage: "/services/business-website.svg",
    imageAlt: "Abstract concept illustration of a business website layout",
    suitableFor: [
      "Small and local businesses",
      "Startups and service providers",
      "Independent professionals",
    ],
    deliverables: [
      "Custom website design",
      "Responsive page layouts",
      "Business information and service pages",
      "Contact form integration",
      "SEO-ready page structure",
      "Performance-minded implementation",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    ctaLabel: "Explore this service",
    publicationStatus: "published",
  },
  {
    id: "ecommerce-websites",
    slug: "ecommerce-websites",
    order: 2,
    number: "02",
    title: "E-commerce Website Development",
    shortTitle: "E-commerce",
    shortDescription:
      "Modern online shopping experiences tailored to products, customers, and business requirements.",
    description:
      "A storefront can be shaped around your product catalogue and the way customers browse. Commerce features are planned to fit the requirements agreed for each project.",
    icon: "shopping-bag",
    previewImage: "/services/ecommerce.svg",
    imageAlt: "Abstract concept illustration of an online storefront",
    suitableFor: [
      "Retail businesses",
      "Product brands",
      "Online stores",
      "Entrepreneurs",
    ],
    deliverables: [
      "Product catalogue and detail pages",
      "Search and filtering",
      "Shopping cart experience",
      "Checkout integration, if in scope",
      "Customer accounts and order tools, if in scope",
      "Product administration, if in scope",
    ],
    technologies: ["Next.js", "React", "FastAPI or Node.js", "MySQL"],
    scopeNote:
      "Payment gateways, inventory, administration, authentication, and backend functionality depend on the agreed project scope and third-party services.",
    ctaLabel: "Explore this service",
    publicationStatus: "published",
  },
  {
    id: "landing-pages",
    slug: "landing-pages",
    order: 3,
    number: "03",
    title: "Landing Page Development",
    shortTitle: "Landing pages",
    shortDescription:
      "Focused landing pages designed to communicate value and encourage meaningful customer actions.",
    description:
      "A focused page brings the key message, supporting details, and next step into one coherent experience for a campaign, launch, or service.",
    icon: "layout-template",
    previewImage: "/services/landing-page.svg",
    imageAlt: "Abstract concept illustration of a focused landing page",
    suitableFor: [
      "Marketing campaigns",
      "Product launches and startup validation",
      "Lead generation and service promotions",
    ],
    deliverables: [
      "Custom landing page design",
      "Responsive layouts",
      "Clear call-to-action placement",
      "Lead form integration, if required",
      "Creative animations, where appropriate",
      "SEO metadata and performance-minded implementation",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "GSAP"],
    scopeNote:
      "Design and implementation do not guarantee conversion rates or campaign outcomes.",
    ctaLabel: "Explore this service",
    publicationStatus: "published",
  },
  {
    id: "portfolio-websites",
    slug: "portfolio-websites",
    order: 4,
    number: "04",
    title: "Portfolio Website Development",
    shortTitle: "Portfolio websites",
    shortDescription:
      "Distinctive personal branding websites that showcase creative work, skills, and professional identity.",
    description:
      "A portfolio can bring selected work, background, and individual style together in a responsive home for your professional identity.",
    icon: "palette",
    previewImage: "/services/portfolio.svg",
    imageAlt:
      "Abstract concept illustration of an editorial creative portfolio",
    suitableFor: [
      "Developers and designers",
      "Photographers and freelancers",
      "Creative professionals",
    ],
    deliverables: [
      "Personal branding layout",
      "Project showcase and profile sections",
      "Interactive animations, where appropriate",
      "Contact integration",
      "Responsive design",
      "Optional 3D visual experience",
    ],
    technologies: ["Next.js", "React", "GSAP", "Three.js"],
    scopeNote:
      "Advanced 3D functionality is an optional feature and is planned against the project’s performance and content needs.",
    ctaLabel: "Explore this service",
    publicationStatus: "published",
  },
  {
    id: "web-applications",
    slug: "web-applications",
    order: 5,
    number: "05",
    title: "Custom Web Applications",
    shortTitle: "Web applications",
    shortDescription:
      "Tailored web applications developed around specific business workflows and functional requirements.",
    description:
      "When a standard website is not enough, a custom application can organize the interfaces, data, and integrations needed for a defined workflow.",
    icon: "code-xml",
    previewImage: "/services/web-application.svg",
    imageAlt:
      "Abstract concept illustration of a custom web application interface",
    suitableFor: [
      "Startups and small businesses",
      "Internal business teams",
      "Entrepreneurs with defined workflows",
    ],
    deliverables: [
      "Custom dashboards and interfaces",
      "Authentication and role-based screens, if in scope",
      "API and database integration, if in scope",
      "Business management portals",
      "Administrative interfaces",
    ],
    technologies: ["Next.js", "React", "FastAPI", "Node.js", "MySQL", "Docker"],
    scopeNote:
      "Application functionality, integrations, and operational requirements are defined from approved project requirements.",
    ctaLabel: "Explore this service",
    publicationStatus: "published",
  },
  {
    id: "redesign-maintenance",
    slug: "redesign-maintenance",
    order: 6,
    number: "06",
    title: "Website Redesign and Maintenance",
    shortTitle: "Redesign & maintenance",
    shortDescription:
      "Improve existing websites through modern design, responsive layouts, and targeted technical improvements.",
    description:
      "An existing site can be reviewed and improved in focused areas, from its visual presentation and responsive behavior to agreed upkeep tasks.",
    icon: "settings",
    previewImage: "/services/redesign.svg",
    imageAlt: "Abstract concept illustration of a refreshed website design",
    suitableFor: [
      "Businesses with outdated websites",
      "Existing website owners",
      "Small businesses and personal brands",
    ],
    deliverables: [
      "UI modernization",
      "Responsive layout improvements",
      "Bug fixes and targeted performance improvements",
      "Accessibility improvements",
      "Content updates, if in scope",
      "Dependency maintenance, if agreed",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    scopeNote:
      "Maintenance terms are defined separately. This service does not imply unlimited maintenance, guaranteed security, or permanent support.",
    ctaLabel: "Explore this service",
    publicationStatus: "published",
  },
] satisfies FreelanceService[];

export const publishedServices = services
  .filter((service) => service.publicationStatus === "published")
  .sort((a, b) => a.order - b.order);

export function getServiceHref(service: Pick<FreelanceService, "slug">) {
  return `/services#${service.slug}`;
}
