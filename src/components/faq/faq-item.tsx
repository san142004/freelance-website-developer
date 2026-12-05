import { Minus, Plus } from "lucide-react";
import type { FaqEntry } from "@/types/faq";

export function FaqItem({
  entry,
  id,
  index,
  expanded,
  toggle,
}: {
  entry: FaqEntry;
  id: string;
  index: number;
  expanded: boolean;
  toggle: () => void;
}) {
  return (
    <li className="faq-item">
      <h3>
        <button
          type="button"
          id={`${id}-trigger`}
          aria-expanded={expanded}
          aria-controls={`${id}-panel`}
          onClick={toggle}
          className="faq-trigger"
        >
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          {entry.question}
          {expanded ? (
            <Minus aria-hidden="true" size={19} />
          ) : (
            <Plus aria-hidden="true" size={19} />
          )}
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-trigger`}
        aria-hidden={!expanded}
        inert={!expanded}
        className={`service-accordion-panel${expanded ? " is-open" : ""}`}
      >
        <div className="faq-answer">
          <p>{entry.answer}</p>
        </div>
      </div>
    </li>
  );
}
