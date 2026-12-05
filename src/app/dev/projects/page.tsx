import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { SelectedProjects } from "@/components/sections/selected-projects";
import { ProjectFilter } from "@/components/projects/project-filter";
import { ProjectCard } from "@/components/projects/project-card";

export default async function ProjectsPreview() {
  if (process.env.NODE_ENV === "production") notFound();
  const { projectSamples, draftSample } = await import("./fixtures");
  return (
    <main id="main-content" className="project-page">
      <Container>
        <p className="eyebrow">Development preview</p>
        <h1 className="project-display">Project Layouts</h1>
        <p className="project-lede">
          Sample entries demonstrate interaction and layout. Screenshot slots
          are labeled.
        </p>
      </Container>
      <SelectedProjects projects={projectSamples} preview />
      <Container>
        <h2 className="h2 mb-8">Filter Samples</h2>
        <ProjectFilter projects={projectSamples} base="/dev/projects" />
        <h2 className="h2 mt-16 mb-8">Draft State</h2>
        <ProjectCard project={draftSample} index={3} base="/dev/projects" />
        <h2 className="h2 mt-16 mb-8">Empty Collection</h2>
        <ProjectFilter projects={[]} />
      </Container>
      <SelectedProjects
        projects={projectSamples.slice(0, 2)}
        preview
        staticPreview
      />
    </main>
  );
}
