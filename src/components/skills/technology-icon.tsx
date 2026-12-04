import {
  Braces,
  Database,
  GitBranch,
  Palette,
  Server,
  Sparkles,
  Terminal,
  type LucideIcon,
} from "lucide-react";

const categoryIcons: Record<string, LucideIcon> = {
  frontend: Palette,
  backend: Server,
  database: Database,
  motion: Sparkles,
  tools: Terminal,
};

export function TechnologyIcon({
  category,
  name,
}: {
  category: string;
  name: string;
}) {
  const Icon = categoryIcons[category] ?? GitBranch;
  return (
    <span
      className="inline-flex items-center gap-2"
      title={name}
      aria-label={name}
    >
      <Icon size={16} aria-hidden="true" className="text-accent" />
      <span className="text-sm text-primary">{name}</span>
      <Braces size={10} aria-hidden="true" className="sr-only" />
    </span>
  );
}
