"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { useCardReveal } from "@/hooks/use-card-reveal";

export function DeveloperValues() {
  const listRef = useRef<HTMLOListElement>(null);
  useCardReveal(listRef);

  return (
    <ol ref={listRef} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {profile.values.map((value, index) => (
        <li
          key={value.title}
          data-developer-value
          data-card="value"
          className="premium-card p-5"
        >
          <div className="flex items-start justify-between">
            <span className="text-caption text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="text-accent-dark"
            />
          </div>
          <h3 className="mt-4 text-base font-semibold text-primary">
            {value.title}
          </h3>
          <p className="mt-2 text-body-small text-secondary">
            {value.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
