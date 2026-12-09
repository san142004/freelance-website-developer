"use client";

import { SectionBackground } from "@/components/animations/section-background";
import { AnimatedPath } from "@/components/animations/svg/animated-path";
import { WordReveal } from "@/components/animations/typography/word-reveal";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SkillGrid } from "@/components/skills/skill-grid";
import { TechnologyMarquee } from "@/components/skills/technology-marquee";

export function SkillsSection() {
  return (
    <>
      <Section id="skills" className="relative isolate">
        <SectionBackground variant="skills" />
        <Container className="relative z-10">
          <div data-skills-heading>
            <SectionHeading
              eyebrow="02 — Technology stack"
              title="Powered by Technology."
              level={2}
            />
          </div>
          <WordReveal
            as="p"
            className="mt-5 max-w-xl text-body text-secondary"
            once
          >
            Frontend engineering, responsive styling, API integration, and 3D
            exploration — with GSAP clearly marked as currently learning.
          </WordReveal>
          <div className="mt-8" aria-hidden="true">
            <AnimatedPath variant="horizontal" selfAnimated once />
          </div>
          <div className="mt-10">
            <SkillGrid />
          </div>
        </Container>
      </Section>
      <TechnologyMarquee />
    </>
  );
}
