export type SkillStatus = "verified" | "candidate";

export type SkillCategory = {
  id: string;
  number: string;
  title: string;
  description: string;
  technologies: Array<{
    id: string;
    name: string;
    status: SkillStatus;
  }>;
};

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    number: "01",
    title: "Frontend Development",
    description: "Interface structure, styling and accessible interactions.",
    technologies: [
      { id: "html", name: "HTML5", status: "candidate" },
      { id: "css", name: "CSS3", status: "candidate" },
      { id: "javascript", name: "JavaScript", status: "candidate" },
      { id: "typescript", name: "TypeScript", status: "candidate" },
      { id: "react", name: "React.js", status: "candidate" },
      { id: "nextjs", name: "Next.js", status: "candidate" },
      { id: "tailwind", name: "Tailwind CSS", status: "candidate" },
    ],
  },
  {
    id: "backend",
    number: "02",
    title: "Backend Development",
    description: "Server-side application foundations and API integration.",
    technologies: [
      { id: "node", name: "Node.js", status: "candidate" },
      { id: "fastapi", name: "FastAPI", status: "candidate" },
      { id: "rest", name: "REST APIs", status: "candidate" },
    ],
  },
  {
    id: "database",
    number: "03",
    title: "Database",
    description: "Structured data models and relational database use.",
    technologies: [{ id: "mysql", name: "MySQL", status: "candidate" }],
  },
  {
    id: "motion",
    number: "04",
    title: "Animation and 3D",
    description: "Measured motion, WebGL and interactive visual experiences.",
    technologies: [
      { id: "gsap", name: "GSAP", status: "verified" },
      { id: "three", name: "Three.js", status: "verified" },
      { id: "webgl", name: "WebGL", status: "verified" },
      { id: "r3f", name: "React Three Fiber", status: "verified" },
    ],
  },
  {
    id: "tools",
    number: "05",
    title: "Development Tools",
    description: "Version control and repeatable development workflows.",
    technologies: [
      { id: "git", name: "Git", status: "candidate" },
      { id: "github", name: "GitHub", status: "candidate" },
      { id: "docker", name: "Docker", status: "candidate" },
      { id: "vscode", name: "VS Code", status: "candidate" },
    ],
  },
];
