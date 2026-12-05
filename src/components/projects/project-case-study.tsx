import Link from "next/link";
import type { Project } from "@/types/project";
import { Container } from "@/components/layout/Container";
import { ProjectHero } from "./project-hero";
import { ProjectOverview } from "./project-overview";
import { ProjectFeatures } from "./project-features";
import { ProjectTechnologies } from "./project-technologies";
import { ProjectGallery } from "./project-gallery";
import { ProjectNavigation } from "./project-navigation";

export function ProjectCaseStudy({
  project,
  next,
  previous,
  preview = false,
}: {
  project: Project;
  next?: Project;
  previous?: Project;
  preview?: boolean;
}) {
  return (
    <main id="main-content" className="project-page">
      <Container>
        <ProjectHero project={project} preview={preview} />
        <ProjectOverview project={project} />
        <ProjectFeatures features={project.features} />
        <ProjectTechnologies technologies={project.technologies} />
        <ProjectGallery project={project} sample={preview} />
        {!preview && (
          <Link href="/contact" className="project-action mt-8">
            Discuss a Similar Project
          </Link>
        )}
        <ProjectNavigation
          next={next}
          previous={previous}
          base={preview ? "/dev/projects" : undefined}
        />
      </Container>
    </main>
  );
}
