import { SectionBackground } from "@/components/animations/section-background";
import { TransitionLink as Link } from "@/components/animations/transition-link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";
import { getFeaturedProjects } from "@/lib/projects/queries";
import { Container } from "@/components/layout/Container";
import { HorizontalScroll } from "@/components/animations/horizontal-scroll";
import { CharacterReveal } from "@/components/animations/typography/character-reveal";
import { LineReveal } from "@/components/animations/typography/line-reveal";
import { WordReveal } from "@/components/animations/typography/word-reveal";
import { AnimatedPath } from "@/components/animations/svg/animated-path";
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
          <div className="min-w-0">
            <CharacterReveal as="p" className="eyebrow" once>
              {staticPreview ? "Static motion alternative" : "Selected works"}
            </CharacterReveal>
            <LineReveal
              as="h2"
              id={headingId}
              className="project-display selected-projects-heading"
              masked={!staticPreview}
              once
            >
              Ideas Into <em>Experiences</em>
            </LineReveal>
          </div>
          {projects.length > 0 && (
            <WordReveal as="p" className="text-secondary" once>
              A selection of digital experiences built with creativity,
              precision and purpose.
            </WordReveal>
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
        <div className="mt-8" aria-hidden="true">
          <AnimatedPath variant="horizontal" selfAnimated once />
        </div>
        <Link className="project-action mt-6" href="/projects">
          View All Projects <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </Container>
    </section>
  );
}
