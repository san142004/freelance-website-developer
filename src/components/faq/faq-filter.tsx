"use client";
import { useState } from "react";
import type { FaqCategory, FaqEntry } from "@/types/faq";
import { FaqAccordion } from "./faq-accordion";

export function FaqFilter({ entries }: { entries: readonly FaqEntry[] }) {
  const [selected, setSelected] = useState<FaqCategory | "All Questions">(
    "All Questions",
  );
  const published = entries.filter(
    (entry) => entry.publication === "published",
  );
  const categories = [...new Set(published.map((entry) => entry.category))];
  const visible =
    selected === "All Questions"
      ? published
      : published.filter((entry) => entry.category === selected);
  return (
    <div>
      {categories.length > 1 && (
        <div
          className="project-filters"
          role="group"
          aria-label="Filter questions"
        >
          {(["All Questions", ...categories] as const).map((category) => (
            <button
              type="button"
              aria-pressed={selected === category}
              key={category}
              onClick={() => setSelected(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        {visible.length} questions
      </p>
      <FaqAccordion key={selected} entries={visible} />
    </div>
  );
}
