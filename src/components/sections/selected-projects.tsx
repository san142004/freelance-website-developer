import { SectionBackground } from "@/components/animations/section-background";
import { TransitionLink as Link } from "@/components/animations/transition-link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";
import { getFeaturedProjects } from "@/lib/projects/queries";
import { Container } from "@/components/layout/Container";
import { HorizontalScroll } from "@/components/animations/horizontal-scroll";
import { ProjectCard } from "@/components/projects/project-card";

export function SelectedProjects({
  projects = getFeaturedProjects(),
  preview = false,
  staticPreview = false,
}: {
  projects?: readonly Project[];
  preview?: boolean;
  staticPreview?: boolean;
}) {
  const headingId = staticPreview
    ? "static-projects-heading"
    : "selected-projects-heading";
  return (
    <section
      id={staticPreview ? "static-projects" : "projects"}
      aria-labelledby={headingId}
      className="project-section selected-projects"
    >
      <SectionBackground variant="projects" staticMotion={staticPreview} />
      <Container className="relative">
        <div className="project-intro">
          <div>
            <p className="eyebrow">
              {staticPreview ? "Static motion alternative" : "Selected works"}
            </p>
            <h2
              id={headingId}
              className="project-display selected-projects-heading"
            >
              Ideas Into <em>Experiences</em>
            </h2>
          </div>
          {projects.length > 0 && (
            <p className="text-secondary">
              A selection of digital experiences built with creativity,
              precision and purpose.
            </p>
          )}
        </div>
        {projects.length ? (
          <HorizontalScroll count={projects.length} disabled={staticPreview}>
            {projects.map((project, index) => (
              <li key={project.id}>
                <ProjectCard
                  project={project}
                  index={index}
                  horizontal
                  base={preview ? "/dev/projects" : undefined}
                />
              </li>
            ))}
          </HorizontalScroll>
        ) : (
          <p className="project-empty">
            Project case studies are currently being prepared for publication.
          </p>
        )}
        <Link className="project-action mt-8" href="/projects">
          View All Projects <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </Container>
    </section>
  );
}
