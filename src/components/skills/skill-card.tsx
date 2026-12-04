import type { SkillCategory } from "@/data/skills";
import { CardTilt } from "@/components/animations/card-tilt";
import { TechnologyIcon } from "@/components/skills/technology-icon";

export function SkillCard({ category }: { category: SkillCategory }) {
  return (
    <CardTilt className="h-full">
      <article
        data-skill-card
        className="h-full min-h-[280px] border border-border-subtle bg-surface p-6 transition-colors hover:border-border-accent"
      >
        <div className="flex items-center justify-between">
          <TechnologyIcon category={category.id} name={category.title} />
          <span className="text-caption text-accent">{category.number}</span>
        </div>
        <h3 className="mt-8 h4">{category.title}</h3>
        <p className="mt-3 text-body-small text-secondary">
          {category.description}
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-3">
          {category.technologies.map((technology) => (
            <li key={technology.id} className="flex items-center">
              <TechnologyIcon category={category.id} name={technology.name} />
              {technology.status === "candidate" ? (
                <span className="ml-2 text-caption text-secondary">
                  Candidate
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      </article>
    </CardTilt>
  );
}
