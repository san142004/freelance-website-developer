import {
  AppWindow,
  Atom,
  Box,
  Braces,
  Cable,
  CodeXml,
  Database,
  GitBranch,
  GitFork,
  Grid2X2,
  Layers,
  Monitor,
  Network,
  Package,
  PackageOpen,
  PanelsTopLeft,
  Shield,
  Smartphone,
  Terminal,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  "react.js": Atom,
  react: Atom,
  "next.js": AppWindow,
  typescript: Braces,
  javascript: Zap,
  "javascript es6+": Zap,
  html5: CodeXml,
  css3: Layers,
  "tailwind css": PanelsTopLeft,
  bootstrap: Shield,
  "css grid": Grid2X2,
  flexbox: Workflow,
  "component-based architecture": Network,
  "rest api integration": Cable,
  "state management": Database,
  "responsive design": Smartphone,
  "three.js": Box,
  gsap: Zap,
  git: GitBranch,
  github: GitFork,
  "vs code": CodeXml,
  "chrome devtools": Monitor,
  postman: Cable,
  docker: Box,
  npm: Package,
  yarn: PackageOpen,
  python: Terminal,
};

export function TechnologyIcon({ name }: { name: string }) {
  const Icon = icons[name.toLowerCase()];
  return (
    <span className="technology-label">
      {Icon && <Icon size={15} strokeWidth={1.65} aria-hidden="true" />}
      <span>{name}</span>
    </span>
  );
}
