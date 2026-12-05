"use client";
import { useId, useState } from "react";
import type { FaqEntry } from "@/types/faq";
import { FaqItem } from "./faq-item";

export function FaqAccordion({ entries }: { entries: readonly FaqEntry[] }) {
  const id = useId();
  const [open, setOpen] = useState<string | null>(entries[0]?.id ?? null);
  if (!entries.length) return <p>No questions in this category.</p>;
  return (
    <>
      <ol className="faq-list" role="list">
        {entries.map((entry, index) => (
          <FaqItem
            key={entry.id}
            id={`${id}-${entry.id}`}
            entry={entry}
            index={index}
            expanded={open === entry.id}
            toggle={() =>
              setOpen((current) => (current === entry.id ? null : entry.id))
            }
          />
        ))}
      </ol>
      <noscript>
        <dl className="faq-static">
          {entries.map((entry) => (
            <div key={entry.id}>
              <dt>{entry.question}</dt>
              <dd>{entry.answer}</dd>
            </div>
          ))}
        </dl>
      </noscript>
    </>
  );
}
