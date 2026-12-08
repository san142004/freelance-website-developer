import type { SkillCategory } from "@/data/skills";
import {
  Braces,
  Layers,
  Network,
  Orbit,
  Palette,
  Server,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { CardTilt } from "@/components/animations/card-tilt";
import { TechnologyIcon } from "./technology-icon";

const icons: Record<string, LucideIcon> = {
  frontend: Braces,
  styling: Palette,
  core: Network,
  motion: Orbit,
  tools: Terminal,
  backend: Server,
};

export function SkillCard({ category }: { category: SkillCategory }) {
  const Icon = icons[category.id] ?? Layers;
  return (
    <CardTilt
      className="skill-tile"
      variant={category.id}
      tilt={category.id === "frontend" || category.id === "motion"}
    >
      <article
        data-skill-card
        className="premium-card skill-card"
        data-card="technology"
        data-card-motion-managed="true"
      >
        <div className="skill-card-mark" aria-hidden="true">
          <Icon size={20} strokeWidth={1.35} />
          <span>{category.number}</span>
        </div>
        <h3>{category.title}</h3>
        <p className="text-body-small text-secondary">{category.description}</p>
        <ul className="technology-list">
          {category.technologies.map((technology) => (
            <li key={technology.id} className="technology-badge">
              <TechnologyIcon name={technology.name} />
              {technology.status === "learning" && (
                <span className="technology-status">Currently learning</span>
              )}
              {technology.status === "candidate" && (
                <span className="technology-status">Candidate</span>
              )}
              {technology.note && technology.status !== "learning" && (
                <span className="technology-note">{technology.note}</span>
              )}
            </li>
          ))}
        </ul>
      </article>
    </CardTilt>
  );
}
