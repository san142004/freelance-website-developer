import {
  projectCategories,
  type Project,
  type ProjectImage,
} from "@/types/project";

export function isProjectUrl(value: string) {
  try {
    const url = new URL(value);
    return (
      ["https:", "http:"].includes(url.protocol) &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}

export function validateProjects(projects: readonly Project[]) {
  const errors: string[] = [];
  const ids = new Set<string>();
  const slugs = new Set<string>();
  const assets = new Map<string, ProjectImage>();
  for (const project of projects) {
    const report = (message: string) =>
      errors.push(`${project.slug}: ${message}`);
    if (!project.id.trim() || ids.has(project.id))
      report("Missing or duplicate ID");
    if (
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug) ||
      slugs.has(project.slug)
    )
      report("Invalid or duplicate slug");
    ids.add(project.id);
    slugs.add(project.slug);
    if (!projectCategories.includes(project.category))
      report("Invalid category");
    if (!["draft", "published"].includes(project.publication))
      report("Invalid publication status");
    if (!Number.isFinite(project.order)) report("Invalid display order");
    if (
      project.publication === "published" &&
      (!project.title.trim() ||
        !project.description.trim() ||
        !project.role?.trim() ||
        !project.contribution?.trim() ||
        !project.cover ||
        !project.technologies?.length ||
        !project.publicationNotes?.trim())
    ) {
      report(
        "Published projects require a title, description, role, contribution, cover, technologies and publication notes",
      );
    }
    for (const link of Object.values(project.links ?? {})) {
      if (!isProjectUrl(link.url)) report("Invalid external URL");
    }
    const video = project.demoVideo;
    if (
      video &&
      (!/^\/projects\/(?:[\w-]+\/)+[\w.-]+\.(mp4|webm)$/i.test(video.src) ||
        !/^\/projects\/(?:[\w-]+\/)+[\w.-]+\.vtt$/i.test(video.captions) ||
        !video.label.trim())
    )
      report("Invalid demo video or captions");
    const images = [
      project.cover,
      project.metadata?.image,
      ...(project.desktop ?? []),
      ...(project.mobile ?? []),
      ...(project.gallery ?? []),
      ...(project.features?.map((feature) => feature.image) ?? []),
    ];
    for (const image of images) {
      if (!image) continue;
      if (
        !/^\/projects\/(?:[\w-]+\/)+[\w.-]+\.(avif|webp|png|jpe?g)$/i.test(
          image.src,
        ) ||
        !image.alt.trim() ||
        ![image.width, image.height].every(
          (size) => Number.isInteger(size) && size > 0,
        )
      )
        report(`Invalid image ${image.src}`);
      const existing = assets.get(image.src);
      if (
        existing &&
        (existing.width !== image.width || existing.height !== image.height)
      )
        report(`Inconsistent image dimensions for ${image.src}`);
      assets.set(image.src, image);
    }
  }
  return errors;
}
