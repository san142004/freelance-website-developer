"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animations/gsap";
import { skillCategories } from "@/data/skills";
import { SkillCard } from "@/components/skills/skill-card";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function SkillGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!ref.current || reducedMotion) return;
      const cards = ref.current.querySelectorAll("[data-skill-card]");
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: "top 82%",
          once: true,
        },
      });
      timeline.from(cards, {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.07,
        ease: "power3.out",
      });

      return () => {
        timeline.scrollTrigger?.kill();
        timeline.kill();
        ScrollTrigger.getAll().forEach((trigger) => {
          if (trigger.trigger === ref.current) trigger.kill();
        });
      };
    },
    { dependencies: [reducedMotion] },
  );

  return (
    <div
      ref={ref}
      className="grid auto-rows-auto gap-4 md:grid-cols-2 xl:grid-cols-6"
    >
      {skillCategories.map((category, index) => (
        <div
          key={category.id}
          className={
            index < 2
              ? "xl:col-span-3"
              : index === 2
                ? "xl:col-span-2"
                : "xl:col-span-2"
          }
        >
          <SkillCard category={category} />
        </div>
      ))}
    </div>
  );
}
