import { TransitionLink as Link } from "@/components/animations/transition-link";
import type { Project } from "@/types/project";
import { AdvancedTextReveal as TextReveal } from "@/components/animations/advanced-text-reveal";
import { RevealMask } from "@/components/animations/reveal-mask";
import { ContourBackground } from "@/components/animations/contour-background";
import { ProjectMockup } from "./project-mockup";
import { ProjectLinks } from "./project-links";

export function ProjectHero({
  project,
  preview = false,
}: {
  project: Project;
  preview?: boolean;
}) {
  return (
    <header className="project-case-hero">
      <ContourBackground />
      <div className="relative">
        <Link
          href={preview ? "/dev/projects" : "/projects"}
          className="project-action"
        >
          ← {preview ? "Projects preview" : "All Projects"}
        </Link>
        <p className="eyebrow mt-8">
          {preview && "Development sample · "}
          {project.category}
        </p>
        <TextReveal as="h1" className="project-display">
          {project.title}
        </TextReveal>
        {project.subtitle && (
          <p className="project-detail-line">{project.subtitle}</p>
        )}
        <p className="project-lede">{project.description}</p>
        <ul className="project-links text-secondary">
          <li>{project.engagement}</li>
          <li>{project.status}</li>
          {project.role && <li>{project.role}</li>}
          {project.publication === "draft" && <li>Draft</li>}
        </ul>
        <ProjectLinks links={project.links} />
        <div className="project-hero-media">
          <RevealMask direction="horizontal" tone="gold">
            <ProjectMockup
              image={project.cover}
              mobile={project.mobile?.[0]}
              variant={project.mockup}
              priority
            />
          </RevealMask>
        </div>
      </div>
    </header>
  );
}
