import type { Project } from "@/types/project";
import { TextReveal } from "@/components/animations/text-reveal";

export function ProjectOverview({ project }: { project: Project }) {
  const sections = [
    ["Developer contribution", project.contribution],
    ["Problem", project.problem],
    ["Approach", project.approach],
    ["Scope", project.scope],
    ["Technical architecture", project.architecture],
    ["Challenges", project.challenges],
    ["Lessons learned", project.lessons],
  ].filter(([, value]) => value);
  return (
    <section
      className="project-chapter"
      aria-labelledby="project-overview-heading"
    >
      <h2 id="project-overview-heading" className="h2">
        Overview
      </h2>
      <div className="project-copy">
        <TextReveal reveal="scroll">
          {project.overview ?? project.detail ?? project.description}
        </TextReveal>
        {(project.client || project.date || project.duration) && (
          <p>
            {[project.client, project.date, project.duration]
              .filter(Boolean)
              .join(" · ")}
          </p>
        )}
        {sections.map(([label, value]) => (
          <div key={label}>
            <h3>{label}</h3>
            <p>{value}</p>
          </div>
        ))}
        {!!project.objectives?.length && (
          <div>
            <h3>Objectives</h3>
            <ul>
              {project.objectives.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
        {!!project.outcomes?.length && (
          <div>
            <h3>Outcomes</h3>
            <ul>
              {project.outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
