"use client";

import { skillCategories } from "@/data/skills";
import { VelocityMarquee } from "@/components/animations/typography/velocity-marquee";

export function TechnologyMarquee() {
  const verified = skillCategories.flatMap((category) =>
    category.technologies
      .filter((technology) => technology.status === "verified")
      .map((technology) => ({
        id: technology.id,
        label: technology.name,
      })),
  );
  if (verified.length === 0) return null;

  return (
    <VelocityMarquee
      items={verified}
      containerClassName="technology-marquee relative overflow-hidden border-y border-border-subtle bg-secondary"
      trackClassName="technology-marquee-track"
      itemClassName="technology-marquee-item"
      starClassName="text-accent"
    />
  );
}
