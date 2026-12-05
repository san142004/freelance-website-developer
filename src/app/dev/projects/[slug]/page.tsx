import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ProjectCaseStudy } from "@/components/projects/project-case-study";

export function generateStaticParams() {
  return [{ slug: "__placeholder__" }];
}

async function SelectedPreview({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { projectSamples, draftSample } = await import("../fixtures");
  const { slug } = await params;
  const index = projectSamples.findIndex((project) => project.slug === slug);
  const project =
    index < 0
      ? slug === draftSample.slug
        ? draftSample
        : undefined
      : projectSamples[index];
  if (!project) notFound();
  return (
    <ProjectCaseStudy
      project={project}
      next={index >= 0 ? projectSamples[index + 1] : undefined}
      previous={projectSamples[index - 1]}
      preview
    />
  );
}

export default function PreviewCaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <Suspense
      fallback={
        <main id="main-content" className="project-page">
          <p className="container-standard" role="status">
            Loading case study…
          </p>
        </main>
      }
    >
      <SelectedPreview params={params} />
    </Suspense>
  );
}
