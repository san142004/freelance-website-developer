import type { Project, ProjectImage } from "@/types/project";
import { ProjectImageReveal } from "@/components/animations/project-image-reveal";
import { ProjectMockup } from "./project-mockup";

export function ProjectGallery({
  project,
  sample = false,
}: {
  project: Project;
  sample?: boolean;
}) {
  const images = new Map<
    string,
    { image: ProjectImage; variant: "raw" | "mobile" }
  >();
  for (const image of [...(project.desktop ?? []), ...(project.gallery ?? [])])
    images.set(image.src, { image, variant: "raw" });
  for (const image of project.mobile ?? [])
    images.set(image.src, { image, variant: "mobile" });
  const video = project.demoVideo?.verified ? project.demoVideo : undefined;
  if (!images.size && !sample && !video) return null;
  return (
    <section
      className="project-gallery"
      aria-labelledby="project-gallery-heading"
    >
      <h2 className="h2" id="project-gallery-heading">
        Project Gallery
      </h2>
      {(images.size > 0 || sample) && (
        <ul>
          {images.size ? (
            Array.from(images.values(), ({ image, variant }) => (
              <li key={image.src}>
                <figure>
                  <ProjectImageReveal>
                    <ProjectMockup image={image} variant={variant} />
                  </ProjectImageReveal>
                  {image.caption && <figcaption>{image.caption}</figcaption>}
                </figure>
              </li>
            ))
          ) : (
            <>
              <li>
                <figure>
                  <ProjectMockup variant="browser" />
                  <figcaption>Desktop screenshot slot</figcaption>
                </figure>
              </li>
              <li>
                <figure>
                  <ProjectMockup variant="mobile" />
                  <figcaption>Mobile screenshot slot</figcaption>
                </figure>
              </li>
            </>
          )}
        </ul>
      )}
      {video && (
        <video
          className="mt-8 w-full"
          controls
          preload="metadata"
          aria-label={video.label}
        >
          <source src={video.src} />
          <track
            src={video.captions}
            kind="captions"
            srcLang="en"
            label="English"
            default
          />
        </video>
      )}
    </section>
  );
}
