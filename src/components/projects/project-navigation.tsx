import { TransitionLink as Link } from "@/components/animations/transition-link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";
import { ProjectMockup } from "./project-mockup";
import { ProjectImageReveal } from "@/components/animations/project-image-reveal";

export function ProjectNavigation({
  previous,
  next,
  base = "/projects",
}: {
  previous?: Project;
  next?: Project;
  base?: string;
}) {
  return (
    <nav className="project-navigation" aria-label="Case study navigation">
      {next && (
        <Link
          className="project-next project-hover"
          data-project-cursor="next"
          href={`${base}/${next.slug}`}
        >
          <div>
            <p className="eyebrow">Next Project</p>
            <p className="h2">{next.title}</p>
            <ArrowUpRight aria-hidden="true" size={24} />
          </div>
          <ProjectImageReveal>
            <ProjectMockup image={next.cover} variant={next.mockup} />
          </ProjectImageReveal>
        </Link>
      )}
      <div className="project-links">
        {previous && (
          <Link
            className="project-action"
            data-project-cursor="previous"
            href={`${base}/${previous.slug}`}
          >
            ← Previous Project <span className="sr-only">{previous.title}</span>
          </Link>
        )}
        <Link className="project-action" href={base}>
          {base === "/projects"
            ? "View All Projects"
            : "Back to Projects Preview"}
        </Link>
      </div>
    </nav>
  );
}
