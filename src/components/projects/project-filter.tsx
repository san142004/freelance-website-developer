import type { Project } from "@/types/project";
import {
  getProjectCategories,
  getPublishedProjects,
} from "@/lib/projects/queries";
import { ProjectCard } from "./project-card";
import { ProjectFilterControls } from "./project-filter-controls";

export function ProjectFilter({
  projects,
  base,
}: {
  projects: readonly Project[];
  base?: string;
}) {
  const published = getPublishedProjects(projects);
  if (!published.length)
    return (
      <p className="project-empty">
        Project case studies are currently being prepared for publication.
      </p>
    );

  return (
    <ProjectFilterControls
      categories={getProjectCategories(published)}
      entries={published.map((project, index) => ({
        id: project.id,
        category: project.category,
        card: <ProjectCard project={project} index={index} base={base} />,
      }))}
    />
  );
}
