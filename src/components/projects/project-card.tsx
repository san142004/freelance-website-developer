import { TransitionLink as Link } from "@/components/animations/transition-link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";
import { ProjectHover } from "@/components/animations/project-hover";
import { ProjectImageReveal } from "@/components/animations/project-image-reveal";
import { ProjectMockup } from "./project-mockup";

export function ProjectCard({
  project,
  index,
  horizontal = false,
  base = "/projects",
}: {
  project: Project;
  index: number;
  horizontal?: boolean;
  base?: string;
}) {
  const href = `${base}/${project.slug}`;
  return (
    <article className="project-card">
      <ProjectHover>
        <ProjectImageReveal horizontal={horizontal}>
          <Link
            href={href}
            data-project-cursor
            aria-label={`View case study for ${project.title}`}
            className="project-card-media"
          >
            <ProjectMockup
              image={project.cover}
              mobile={project.mobile?.[0]}
              variant={project.mockup}
              title={project.title}
              category={project.category}
            />
          </Link>
        </ProjectImageReveal>
        <div className="project-card-info">
          <span className="project-number" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <p className="eyebrow">{project.category}</p>
            <h3 data-project-title className="project-card-title">
              {project.title}
            </h3>
            <p className="text-secondary">{project.description}</p>
            <p className="project-detail-line">
              {project.engagement} · {project.status}
              {project.publication === "draft" && " · Draft"}
            </p>
            {!!project.tags?.length && (
              <ul className="project-tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}
          </div>
          <Link href={href} className="project-action">
            View Case Study <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </ProjectHover>
    </article>
  );
}
