import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";
import { isProjectUrl } from "@/lib/projects/validation";

const actions = {
  live: "Visit Live Website",
  repository: "View GitHub Repository",
  demo: "View Demo",
} as const;

export function ProjectLinks({ links }: { links: Project["links"] }) {
  const verified = (Object.keys(actions) as (keyof typeof actions)[]).filter(
    (key) => links?.[key]?.verified && isProjectUrl(links[key].url),
  );
  if (!verified.length) return null;
  return (
    <ul className="project-links" aria-label="External project links">
      {verified.map((key) => (
        <li key={key}>
          <a
            className="project-action"
            href={links?.[key]?.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {actions[key]}
            <span className="sr-only"> (opens in a new tab)</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
