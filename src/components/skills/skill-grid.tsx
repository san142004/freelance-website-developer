"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { motionTokens } from "@/lib/animations/motion-tokens";
import { skillCategories } from "@/data/skills";
import { SkillCard } from "@/components/skills/skill-card";
import { useMotionQuality } from "@/hooks/use-motion-quality";

export function SkillGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const quality = useMotionQuality();

  useGSAP(
    () => {
      if (!ref.current || quality === "minimal" || quality === "reduced")
        return;
      const cards = ref.current.querySelectorAll("[data-skill-card]");
      if (!cards.length) return;
      gsap.from(cards, {
        y: quality === "full" ? 20 : 12,
        scale: quality === "full" ? 0.97 : 0.985,
        immediateRender: false,
        opacity: 0.48,
        duration: motionTokens.duration.cardReveal,
        stagger: motionTokens.stagger.small,
        ease: motionTokens.ease.entrance,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 84%",
          once: true,
        },
      });
    },
    { scope: ref, dependencies: [quality], revertOnUpdate: true },
  );

  return (
    <div ref={ref} className="skills-bento">
      {skillCategories.map((category) => (
        <SkillCard key={category.id} category={category} />
      ))}
    </div>
  );
}
