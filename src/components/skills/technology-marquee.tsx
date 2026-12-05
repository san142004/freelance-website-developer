"use client";

import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { useAnimationVisibility } from "@/hooks/use-animation-visibility";
import { useMotionQuality } from "@/hooks/use-motion-quality";

export function TechnologyMarquee() {
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const visible = useAnimationVisibility(ref);
  const quality = useMotionQuality();
  const reducedMotion = quality === "minimal" || quality === "reduced";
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
        className={`technology-marquee-track ${paused || reducedMotion || !visible ? "is-paused" : ""}`}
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
      <button
        type="button"
        onClick={() => setPaused((current) => !current)}
        className="absolute right-4 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-border-subtle bg-background"
        aria-label={
          paused ? "Play technology marquee" : "Pause technology marquee"
        }
      >
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </div>
  );
}
