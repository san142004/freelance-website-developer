import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCaseStudy } from "@/components/projects/project-case-study";
import {
  getNextProject,
  getPreviousProject,
  getProjectBySlug,
  getPublishedProjects,
} from "@/lib/projects/queries";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  const published = getPublishedProjects();
  // Cache Components requires a build-time param. This sentinel returns 404.
  return published.length
    ? published.map(({ slug }) => ({ slug }))
    : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProjectBySlug((await params).slug);
  if (!project) notFound();
  const title = project.metadata?.title ?? `${project.title} | Royal Portfolio`;
  const description = project.metadata?.description ?? project.description;
  const image = project.metadata?.image ?? project.cover;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: image
        ? [
            {
              url: image.src,
              alt: image.alt,
              width: image.width,
              height: image.height,
            },
          ]
        : undefined,
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  return (
    <ProjectCaseStudy
      project={project}
      next={getNextProject(slug)}
      previous={getPreviousProject(slug)}
    />
  );
}
