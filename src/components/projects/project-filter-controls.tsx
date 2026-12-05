"use client";

import { useState, type ReactNode } from "react";
import type { ProjectCategory } from "@/types/project";

export function ProjectFilterControls({
  categories,
  entries,
}: {
  categories: readonly ProjectCategory[];
  entries: readonly {
    id: string;
    category: ProjectCategory;
    card: ReactNode;
  }[];
}) {
  const [selected, setSelected] = useState<ProjectCategory | "All">("All");
  const visible =
    selected === "All"
      ? entries
      : entries.filter((entry) => entry.category === selected);
  return (
    <section aria-label="Project collection">
      <h2 className="sr-only">Project collection</h2>
      <div
        className="project-filters"
        role="group"
        aria-label="Filter by category"
      >
        {(["All", ...categories] as const).map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={category === selected}
            onClick={() => setSelected(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {visible.length} projects
      </p>
      {visible.length ? (
        <ul key={selected} className="project-grid">
          {visible.map((entry) => (
            <li key={entry.id}>{entry.card}</li>
          ))}
        </ul>
      ) : (
        <p className="project-empty">No projects in this category.</p>
      )}
    </section>
  );
}
