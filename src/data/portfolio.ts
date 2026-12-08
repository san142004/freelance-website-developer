import type { Project } from "@/types/project";
import type { FreelanceService } from "@/types/service";

export type ExperienceEntry = {
  id: string;
  role: string;
  company: string;
  period: string;
  technologies: readonly string[];
  highlights: readonly string[];
};

export type EducationEntry = {
  id: string;
  kind: "Education" | "Certification";
  title: string;
  institution: string;
  period: string;
  note?: string;
};

export type PortfolioSkillStatus = "verified" | "learning" | "candidate";

export type PortfolioSkillCategory = {
  id: string;
  number: string;
  title: string;
  description: string;
  technologies: ReadonlyArray<{
    id: string;
    name: string;
    status: PortfolioSkillStatus;
    note?: string;
  }>;
};

export const portfolioData = {
  profile: {
    name: "Sanchit Pawar",
    initials: "SP",
    brand: "Sanchit Pawar",
    role: "Frontend Developer | React.js Developer",
    heroHeadline: {
      prefix: "Crafting Digital",
      emphasis: "Experiences That",
      suffix: "Make an Impact.",
      full: "Crafting Digital Experiences That Make an Impact.",
    },
    location: "Thane, Maharashtra, India",
    email: "sanchitpawar53@gmail.com",
    phone: "+91 9923960081",
    githubUrl: "https://github.com/san142004",
    linkedinUrl: null as string | null,
    profileImagePath: null as string | null,
    profileImageAlt: "Initials avatar for Sanchit Pawar",
    resumePath: null as string | null,
    availability: "available" as const,
    introduction:
      "I build responsive, user-focused web experiences with React.js, Next.js, and modern frontend technologies. I enjoy turning complex ideas into clean, interactive, and intuitive interfaces.",
    about:
      "I'm a developer focused on building modern, responsive, and user-centric web applications. I have hands-on experience working with React.js, Next.js, TypeScript, and modern CSS frameworks. During my internship at BrightWave Software, I worked on production dashboards, CRM workflows, API-integrated interfaces, and client-facing web experiences. I also enjoy exploring interactive web experiences using Three.js and modern animation techniques.",
    values: [
      {
        title: "Clean and Maintainable Code",
        description:
          "Structure components and state for clarity, reuse, and long-term maintenance.",
      },
      {
        title: "Responsive Design",
        description:
          "Build layouts that remain readable and usable across mobile, tablet, and desktop viewports.",
      },
      {
        title: "Interactive User Interfaces",
        description:
          "Combine strong typography, accessible controls, and measured motion with clear intent.",
      },
      {
        title: "API-Integrated Workflows",
        description:
          "Connect frontend screens cleanly to REST APIs, tables, and form validations.",
      },
      {
        title: "Attention to Detail",
        description:
          "Review accessibility, contrast, edge cases, and interactive states carefully.",
      },
      {
        title: "Continuous Learning",
        description:
          "Deepening skills across Three.js, GSAP motion, and core Python backend fundamentals.",
      },
    ],
    interests: [
      "React.js and Next.js applications",
      "Responsive frontend architecture",
      "CRM and dashboard interfaces",
      "REST API integration",
      "Interactive Three.js experiences",
      "Accessible UI engineering",
    ],
  },
  experience: [
    {
      id: "brightwave-software",
      role: "Frontend Developer Intern",
      company: "BrightWave Software",
      period: "July 2026 – September 2026",
      technologies: [
        "React.js",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "REST APIs",
        "Git",
      ],
      highlights: [
        "Developed modular and accessible UI components for dashboards, administrative workflows, and client-facing pages.",
        "Integrated frontend screens with REST APIs, asynchronous state, structured data tables, and interactive form validations.",
        "Worked on Real Estate CRM workflows covering lead tracking, site visit schedules, booking pipelines, KYC verification, agreements, and inventory management.",
        "Built Dcodetech website features including reusable navigation, course filters, FAQ accordions, testimonial sliders, and dynamic course-detail views.",
        "Used Git and GitHub for collaborative development, pull requests, and code reviews.",
      ],
    },
  ] satisfies readonly ExperienceEntry[],
  educationAndCertifications: [
    {
      id: "bsc-it-mumbai-university",
      kind: "Education",
      title: "B.Sc. in Information Technology",
      institution: "Mumbai University",
      period: "Graduated 2025",
    },
    {
      id: "full-stack-python-nettech",
      kind: "Certification",
      title: "Full Stack Python",
      institution: "NetTech India, Kalyan (W)",
      period: "November 2025 – May 2026",
    },
  ] satisfies readonly EducationEntry[],
  skills: [
    {
      id: "frontend",
      number: "01",
      title: "Frontend Engineering",
      description: "Modern component-based web interfaces and semantic markup.",
      technologies: [
        { id: "react", name: "React.js", status: "verified" },
        { id: "nextjs", name: "Next.js", status: "verified" },
        { id: "typescript", name: "TypeScript", status: "verified" },
        { id: "javascript", name: "JavaScript ES6+", status: "verified" },
        { id: "html5", name: "HTML5", status: "verified" },
        { id: "css3", name: "CSS3", status: "verified" },
      ],
    },
    {
      id: "styling",
      number: "02",
      title: "Creative Styling",
      description:
        "Responsive layout systems, utility-first CSS, and visual consistency.",
      technologies: [
        { id: "tailwind", name: "Tailwind CSS", status: "verified" },
        { id: "bootstrap", name: "Bootstrap", status: "verified" },
        { id: "css-grid", name: "CSS Grid", status: "verified" },
        { id: "flexbox", name: "Flexbox", status: "verified" },
      ],
    },
    {
      id: "core",
      number: "03",
      title: "Core Development",
      description:
        "Scalable frontend architecture, data integration, and responsive behavior.",
      technologies: [
        {
          id: "component-arch",
          name: "Component-Based Architecture",
          status: "verified",
        },
        {
          id: "rest-api",
          name: "REST API Integration",
          status: "verified",
        },
        {
          id: "state-management",
          name: "State Management",
          status: "verified",
        },
        {
          id: "responsive-design",
          name: "Responsive Design",
          status: "verified",
        },
      ],
    },
    {
      id: "motion",
      number: "04",
      title: "3D and Motion",
      description:
        "Interactive WebGL scenes with Three.js and ongoing GSAP motion study.",
      technologies: [
        { id: "three", name: "Three.js", status: "verified" },
        {
          id: "gsap",
          name: "GSAP",
          status: "learning",
          note: "Currently learning",
        },
      ],
    },
    {
      id: "tools",
      number: "05",
      title: "Developer Tools",
      description:
        "Version control, API testing, debugging, containers, and package workflows.",
      technologies: [
        { id: "git", name: "Git", status: "verified" },
        { id: "github", name: "GitHub", status: "verified" },
        { id: "vscode", name: "VS Code", status: "verified" },
        { id: "devtools", name: "Chrome DevTools", status: "verified" },
        { id: "postman", name: "Postman", status: "verified" },
        { id: "docker", name: "Docker", status: "verified" },
        { id: "npm", name: "NPM", status: "verified" },
        { id: "yarn", name: "Yarn", status: "verified" },
      ],
    },
    {
      id: "backend",
      number: "06",
      title: "Backend Foundations",
      description:
        "Core Python foundations and basic backend development support.",
      technologies: [
        {
          id: "python",
          name: "Python",
          status: "verified",
          note: "Core and Basic Backend Development",
        },
      ],
    },
  ] satisfies readonly PortfolioSkillCategory[],
  projects: [
    {
      id: "royal-regency-suites",
      slug: "royal-regency-suites",
      title: "Royal Regency Suites — Dubai Marina",
      shortTitle: "Royal Regency Suites",
      subtitle: "Luxury Hospitality Web Platform & 360° Virtual Tour",
      category: "Luxury Hospitality Website",
      tags: ["Three.js", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
      engagement: "Personal Project",
      role: "Frontend & Interactive 3D Developer",
      contribution:
        "Designed and implemented the hospitality interface, room catalog views, and interactive Three.js 360-degree room tour.",
      status: "Complete",
      publication: "published",
      featured: true,
      order: 1,
      mockup: "browser",
      description:
        "A luxury hospitality web platform featuring interactive room catalogs, amenities, dining guides, and inquiry flows.",
      overview:
        "A luxury hospitality web platform crafted to showcase suites, amenities, dining guides, and guest inquiry flows alongside an interactive Three.js 360-degree virtual room tour.",
      approach:
        "Combined structured Bootstrap and semantic HTML5/CSS3 hospitality pages with a WebGL panoramic viewer supporting pointer/touch controls, zoom, auto-rotation, and interactive 3D raycasted hotspots.",
      features: [
        {
          title: "360-Degree WebGL Virtual Room Tour",
          description:
            "Interactive 360-degree WebGL virtual room tour built with Three.js.",
        },
        {
          title: "Panoramic Camera Controls",
          description:
            "Panoramic scene rendering with touch and mouse camera controls, dynamic zoom, and auto-rotation.",
        },
        {
          title: "3D Hotspots & Raycasting",
          description:
            "Interactive 3D hotspots and raycasting for room transitions and contextual room details.",
        },
      ],
      technologies: [
        {
          name: "Three.js",
          category: "motion",
          description: "360° WebGL scenes and raycasting",
        },
        {
          name: "JavaScript",
          category: "frontend",
          description: "Interactive tour & UI logic",
        },
        {
          name: "HTML5",
          category: "frontend",
          description: "Semantic hospitality structure",
        },
        {
          name: "CSS3",
          category: "frontend",
          description: "Custom editorial styling",
        },
        {
          name: "Bootstrap",
          category: "frontend",
          description: "Responsive grid and components",
        },
      ],
      publicationNotes:
        "Finalized portfolio project entry approved by Sanchit Pawar without external live URLs or unverified metrics.",
    },
    {
      id: "foodiedelight",
      slug: "foodiedelight",
      title: "FoodieDelight — Food Ordering Platform",
      shortTitle: "FoodieDelight",
      subtitle: "Responsive Menu, Cart & Checkout Web Application",
      category: "E-commerce Web Application",
      tags: ["JavaScript ES6+", "HTML5", "CSS3", "LocalStorage API"],
      engagement: "Personal Project",
      role: "Frontend Developer",
      contribution:
        "Built the dynamic menu filtering, client-side cart state, checkout validation, invoice modal, and LocalStorage persistence.",
      status: "Complete",
      publication: "published",
      featured: true,
      order: 2,
      mockup: "laptop",
      description:
        "A responsive food ordering application with dynamic menus, category filtering, cart management, and checkout functionality.",
      overview:
        "A responsive food ordering web application engineered with modular ES6+ JavaScript for fast category filtering, real-time cart calculations, and persistent order summaries.",
      approach:
        "Structured clean state synchronization between menu cards, cart quantity controls, checkout form validation, invoice modal rendering, and browser LocalStorage persistence.",
      features: [
        {
          title: "Dynamic Menus & Category Filtering",
          description:
            "Dynamic menu rendering and instant category-based filtering.",
        },
        {
          title: "Cart, Validation & Invoice Generation",
          description:
            "Cart quantity controls, total bill calculation, checkout validation, and invoice modal generation.",
        },
        {
          title: "LocalStorage Persistence",
          description:
            "LocalStorage persistence for cart configurations and simulated order records.",
        },
      ],
      technologies: [
        {
          name: "JavaScript ES6+",
          category: "frontend",
          description: "Modular cart, filter, and invoice logic",
        },
        {
          name: "HTML5",
          category: "frontend",
          description: "Accessible menu and checkout forms",
        },
        {
          name: "CSS3",
          category: "frontend",
          description: "Responsive card and modal layout",
        },
        {
          name: "LocalStorage API",
          category: "tools",
          description: "Persistent cart and order records",
        },
      ],
      publicationNotes:
        "Finalized portfolio project entry approved by Sanchit Pawar without external live URLs or unverified metrics.",
    },
  ] satisfies readonly Project[],
  services: [
    {
      id: "frontend-development",
      slug: "frontend-development",
      order: 1,
      number: "01",
      title: "Frontend Website Development",
      shortTitle: "Frontend websites",
      shortDescription:
        "Clean, responsive, and accessible websites built with semantic HTML5, modern CSS3, Tailwind CSS, and JavaScript.",
      description:
        "Thoughtfully structured frontend websites focused on readability, responsive layouts, accessible interactions, and maintainable code across devices.",
      icon: "globe",
      previewImage: "/services/business-website.svg",
      imageAlt: "Abstract concept illustration of a frontend website layout",
      suitableFor: [
        "Small businesses and local brands",
        "Independent professionals",
        "Personal and studio websites",
      ],
      deliverables: [
        "Semantic, responsive HTML5 and CSS3 layouts",
        "Tailwind CSS or Bootstrap component styling",
        "Accessible navigation and interactive UI states",
        "SEO-ready page structure and metadata",
      ],
      technologies: ["HTML5", "CSS3", "JavaScript ES6+", "Tailwind CSS"],
      ctaLabel: "Explore this service",
      publicationStatus: "published",
    },
    {
      id: "react-nextjs-applications",
      slug: "react-nextjs-applications",
      order: 2,
      number: "02",
      title: "React.js and Next.js Applications",
      shortTitle: "React & Next.js apps",
      shortDescription:
        "Modular React.js and Next.js web applications with TypeScript, structured state management, and REST API integration.",
      description:
        "Component-based React.js and Next.js interfaces designed for dashboards, workflows, course platforms, and interactive client-facing products.",
      icon: "code-xml",
      previewImage: "/services/web-application.svg",
      imageAlt:
        "Abstract concept illustration of a React and Next.js application",
      suitableFor: [
        "Startups and growing teams",
        "Dashboard and CRM interfaces",
        "Businesses needing modular React UI",
      ],
      deliverables: [
        "Reusable React.js and Next.js components",
        "TypeScript types and structured state management",
        "REST API integration and data tables",
        "Interactive form validations and error states",
      ],
      technologies: ["React.js", "Next.js", "TypeScript", "REST APIs"],
      scopeNote:
        "API endpoints, authentication, and backend integration requirements depend on the agreed project brief.",
      ctaLabel: "Explore this service",
      publicationStatus: "published",
    },
    {
      id: "fullstack-web-applications",
      slug: "fullstack-web-applications",
      order: 3,
      number: "03",
      title: "Full-Stack Web Application Development",
      shortTitle: "Full-stack web apps",
      shortDescription:
        "Frontend-led web applications combining React.js and Next.js interfaces with REST APIs and foundational Python backend support.",
      description:
        "Coordinated web application development pairing modern React.js/Next.js frontends with REST API integration and core Python backend development for straightforward workflows.",
      icon: "shopping-bag",
      previewImage: "/services/ecommerce.svg",
      imageAlt: "Abstract concept illustration of a full-stack web application",
      suitableFor: [
        "Early-stage web products",
        "Small business workflow tools",
        "Projects needing frontend + basic Python backend",
      ],
      deliverables: [
        "Responsive React.js or Next.js user interface",
        "Core Python backend endpoints where scoped",
        "REST API integration and validation",
        "Docker-assisted local environment setup if agreed",
      ],
      technologies: ["React.js", "Next.js", "Python", "REST APIs", "Docker"],
      scopeNote:
        "Backend capabilities are scoped honestly around core and basic Python backend development and REST API integration. Complex enterprise infrastructure requires dedicated backend scoping.",
      ctaLabel: "Explore this service",
      publicationStatus: "published",
    },
    {
      id: "business-websites",
      slug: "business-websites",
      order: 4,
      number: "04",
      title: "Business Websites and Landing Pages",
      shortTitle: "Business websites",
      shortDescription:
        "Clear, conversion-minded business websites and focused landing pages shaped around your services and audience.",
      description:
        "Purpose-built business websites and landing pages that present your offering clearly, guide visitors to contact actions, and remain easy to navigate on every screen size.",
      icon: "layout-template",
      previewImage: "/services/landing-page.svg",
      imageAlt:
        "Abstract concept illustration of a business website and landing page",
      suitableFor: [
        "Service providers and agencies",
        "Product launches and campaigns",
        "Small and medium businesses",
      ],
      deliverables: [
        "Custom business or landing page layout",
        "Clear service, FAQ, and inquiry sections",
        "Contact form integration",
        "Responsive mobile and desktop layouts",
      ],
      technologies: ["Next.js", "React.js", "Tailwind CSS", "TypeScript"],
      scopeNote:
        "Design and implementation support clarity and usability without guaranteeing specific commercial or traffic metrics.",
      ctaLabel: "Explore this service",
      publicationStatus: "published",
    },
    {
      id: "responsive-redesign",
      slug: "responsive-redesign",
      order: 5,
      number: "05",
      title: "Responsive Website Redesign",
      shortTitle: "Responsive redesign",
      shortDescription:
        "Modernize existing websites with updated UI hierarchy, CSS Grid/Flexbox responsiveness, and cleaner frontend structure.",
      description:
        "Refresh outdated pages into responsive, well-spaced, accessible interfaces using modern CSS Grid, Flexbox, Tailwind CSS, or React components.",
      icon: "settings",
      previewImage: "/services/redesign.svg",
      imageAlt:
        "Abstract concept illustration of a responsive website redesign",
      suitableFor: [
        "Businesses with outdated or non-responsive sites",
        "Teams migrating static pages to React/Next.js",
        "Websites needing mobile and accessibility fixes",
      ],
      deliverables: [
        "UI and typography modernization",
        "Mobile, tablet, and desktop layout refactoring",
        "Accessibility and keyboard navigation improvements",
        "Cross-browser layout checks",
      ],
      technologies: ["CSS Grid", "Flexbox", "Tailwind CSS", "React.js"],
      scopeNote:
        "Redesign scope covers agreed pages and components rather than open-ended ongoing maintenance.",
      ctaLabel: "Explore this service",
      publicationStatus: "published",
    },
    {
      id: "interactive-3d-experiences",
      slug: "interactive-3d-experiences",
      order: 6,
      number: "06",
      title: "Interactive UI and 3D Web Experiences",
      shortTitle: "Interactive 3D & UI",
      shortDescription:
        "Distinctive interactive interfaces and Three.js WebGL experiences with accessible fallbacks and reduced-motion respect.",
      description:
        "Explore interactive Three.js product or room previews, pointer-responsive visuals, and subtle UI transitions while keeping content fast, readable, and accessible.",
      icon: "palette",
      previewImage: "/services/portfolio.svg",
      imageAlt:
        "Abstract concept illustration of an interactive 3D web experience",
      suitableFor: [
        "Hospitality and showcase websites",
        "Creative portfolios and brand launches",
        "Interactive product or visual previews",
      ],
      deliverables: [
        "Interactive Three.js WebGL scene integration",
        "Camera controls, hotspots, or visual showcase",
        "Subtle UI transitions and micro-interactions",
        "Static fallback and prefers-reduced-motion support",
      ],
      technologies: ["Three.js", "JavaScript ES6+", "React.js", "CSS3"],
      scopeNote:
        "Three.js features are planned against device performance budgets and include static fallbacks. GSAP motion is offered selectively as subtle enhancement.",
      ctaLabel: "Explore this service",
      publicationStatus: "published",
    },
  ] satisfies FreelanceService[],
} as const;
