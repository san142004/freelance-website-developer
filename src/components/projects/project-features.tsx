import type { Project } from "@/types/project";
import { ProjectImageReveal } from "@/components/animations/project-image-reveal";
import { ProjectMockup } from "./project-mockup";

export function ProjectFeatures({
  features,
}: {
  features: Project["features"];
}) {
  if (!features?.length) return null;
  return (
    <section className="project-chapter">
      <h2 className="h2">Features</h2>
      <ul className="project-copy">
        {features.map((feature) => (
          <li key={feature.title}>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
            {feature.technicalNote && <p>{feature.technicalNote}</p>}
            {feature.image && (
              <ProjectImageReveal>
                <ProjectMockup image={feature.image} variant="raw" />
              </ProjectImageReveal>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
