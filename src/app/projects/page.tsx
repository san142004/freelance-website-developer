import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ContourBackground } from "@/components/animations/contour-background";
import { ProjectFilter } from "@/components/projects/project-filter";
import { getPublishedProjects } from "@/lib/projects/queries";

const title = "Selected Work | Royal Portfolio";
const description =
  "Explore digital experiences built through modern development, creative thinking and thoughtful design.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
};

export default function ProjectsPage() {
  return (
    <main id="main-content" className="project-page">
      <ContourBackground />
      <Container className="relative">
        <header className="project-list-intro">
          <p className="eyebrow">Projects</p>
          <h1 className="project-display">
            Selected <em>Work</em>
          </h1>
          <p className="project-lede">{description}</p>
        </header>
        <ProjectFilter projects={getPublishedProjects()} />
      </Container>
    </main>
  );
}
