"use client";

import { SectionBackground } from "@/components/animations/section-background";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SkillGrid } from "@/components/skills/skill-grid";
import { TechnologyMarquee } from "@/components/skills/technology-marquee";

export function SkillsSection() {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!ref.current || reducedMotion) return;
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: "top 78%",
          once: true,
        },
      });
      timeline
        .from("[data-skills-eyebrow]", {
          y: 12,
          opacity: 0.58,
          immediateRender: false,
          duration: 0.4,
        })
        .from("[data-skills-heading]", {
          y: 24,
          opacity: 0.58,
          immediateRender: false,
          duration: 0.8,
        })
        .from("[data-skills-copy]", {
          y: 16,
          opacity: 0.58,
          immediateRender: false,
          duration: 0.5,
        });
    },
    { scope: ref, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  return (
    <>
      <Section id="skills" ref={ref} className="relative isolate">
        <SectionBackground variant="skills" />
        <Container className="relative z-10">
          <div data-skills-eyebrow>
            <p className="eyebrow">02 — Technology stack</p>
          </div>
          <div data-skills-heading>
            <SectionHeading
              title="Powered by Technology."
              level={2}
              className="mt-5"
            />
          </div>
          <p
            data-skills-copy
            className="mt-5 max-w-xl text-body text-secondary"
          >
            Frontend engineering, responsive styling, API integration, and 3D
            exploration — with GSAP clearly marked as currently learning.
          </p>
          <div className="mt-12">
            <SkillGrid />
          </div>
        </Container>
      </Section>
      <TechnologyMarquee />
    </>
  );
}
