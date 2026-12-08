"use client";

import { useRef } from "react";
import { skillCategories } from "@/data/skills";
import { useAnimationVisibility } from "@/hooks/use-animation-visibility";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function TechnologyMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useAnimationVisibility(ref);
  const reducedMotion = useReducedMotion();
  const verified = skillCategories.flatMap((category) =>
    category.technologies.filter(
      (technology) => technology.status === "verified",
    ),
  );
  if (verified.length === 0) return null;

  const repeated = [...verified, ...verified];
  return (
    <div
      ref={ref}
      className="technology-marquee relative overflow-hidden border-y border-border-subtle bg-secondary"
    >
      <div
        className={`technology-marquee-track ${reducedMotion || !visible ? "is-paused" : ""}`}
        aria-hidden="true"
      >
        {repeated.map((technology, index) => (
          <span
            key={`${technology.id}-${index}`}
            className="technology-marquee-item"
          >
            {technology.name}
            <span className="text-accent" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
