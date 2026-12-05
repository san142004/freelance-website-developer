import { projects } from "@/data/projects";
import {
  projectCategories,
  type Project,
  type ProjectCategory,
} from "@/types/project";

export function getPublishedProjects(source: readonly Project[] = projects) {
  return source
    .filter((project) => project.publication === "published")
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}

export function getFeaturedProjects(source: readonly Project[] = projects) {
  return getPublishedProjects(source).filter((project) => project.featured);
}

export function getProjectBySlug(
  slug: string,
  source: readonly Project[] = projects,
) {
  return getPublishedProjects(source).find((project) => project.slug === slug);
}

export function getProjectsByCategory(
  category: ProjectCategory,
  source: readonly Project[] = projects,
) {
  return getPublishedProjects(source).filter(
    (project) => project.category === category,
  );
}

export function getProjectCategories(source: readonly Project[] = projects) {
  const available = new Set(
    getPublishedProjects(source).map((project) => project.category),
  );
  return projectCategories.filter((category) => available.has(category));
}

function getAdjacentProject(
  slug: string,
  offset: -1 | 1,
  source: readonly Project[],
) {
  const published = getPublishedProjects(source);
  const index = published.findIndex((project) => project.slug === slug);
  return index < 0 ? undefined : published[index + offset];
}

export function getNextProject(
  slug: string,
  source: readonly Project[] = projects,
) {
  return getAdjacentProject(slug, 1, source);
}

export function getPreviousProject(
  slug: string,
  source: readonly Project[] = projects,
) {
  return getAdjacentProject(slug, -1, source);
}
