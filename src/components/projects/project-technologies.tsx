import type { Project } from "@/types/project";
import { TechnologyIcon } from "@/components/skills/technology-icon";

export function ProjectTechnologies({
  technologies,
}: {
  technologies: Project["technologies"];
}) {
  if (!technologies?.length) return null;
  return (
    <section className="project-chapter">
      <h2 className="h2">Technology Stack</h2>
      <ul className="project-copy">
        {technologies.map((technology) => (
          <li key={technology.name}>
            <TechnologyIcon
              name={technology.name}
              category={technology.category}
            />
            <p>{technology.description ?? technology.category}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
