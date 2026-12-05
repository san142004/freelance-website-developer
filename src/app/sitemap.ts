import type { MetadataRoute } from "next";
import { siteOrigin } from "@/config/contact";
import { getPublishedProjects } from "@/lib/projects/queries";
import type { Project } from "@/types/project";

const staticRoutes: readonly {
  pathname: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}[] = [
  { pathname: "/", changeFrequency: "monthly", priority: 1 },
  { pathname: "/about", changeFrequency: "monthly", priority: 0.8 },
  { pathname: "/services", changeFrequency: "monthly", priority: 0.9 },
  { pathname: "/projects", changeFrequency: "weekly", priority: 0.9 },
  { pathname: "/pricing", changeFrequency: "monthly", priority: 0.8 },
  { pathname: "/contact", changeFrequency: "monthly", priority: 0.85 },
];

export function buildSitemapEntries(
  origin: string | undefined = siteOrigin(),
  publishedProjects: readonly Project[] = getPublishedProjects(),
): MetadataRoute.Sitemap {
  if (!origin) return [];
  const baseEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${origin}${route.pathname === "/" ? "" : route.pathname}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
  const projectEntries: MetadataRoute.Sitemap = publishedProjects
    .filter((project) => project.publication === "published")
    .map((project) => ({
      url: `${origin}/projects/${project.slug}`,
      ...(project.date && !Number.isNaN(Date.parse(project.date))
        ? { lastModified: new Date(project.date) }
        : {}),
      changeFrequency: "monthly",
      priority: 0.75,
    }));
  return [...baseEntries, ...projectEntries];
}

export default function sitemap(): MetadataRoute.Sitemap {
  return buildSitemapEntries();
}
