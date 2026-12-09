"use client";

import { SectionBackground } from "@/components/animations/section-background";
import { ScrollReveal } from "@/components/animations/scroll/scroll-reveal";
import { StaggerReveal } from "@/components/animations/scroll/scroll-stagger";
import { AnimatedPath } from "@/components/animations/svg/animated-path";
import { Briefcase } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";

export function ExperienceSection({
  surface = "page",
}: {
  surface?: "page" | "secondary";
}) {
  return (
    <Section id="experience" surface={surface} className="relative isolate">
      <SectionBackground variant="experience" />
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title={
            <>
              Production{" "}
              <span className="text-accent-light">Work Experience.</span>
            </>
          }
          level={2}
          description="Hands-on frontend engineering across dashboards, CRM workflows, API integrations, and client-facing interfaces."
        />
        <div className="relative mt-12 flex gap-6 sm:gap-8">
          <div
            className="hidden shrink-0 flex-col items-center pt-2 sm:flex"
            aria-hidden="true"
          >
            <span className="size-3 rotate-45 border border-accent bg-background" />
            <div className="mt-2 h-full w-6 flex-1">
              <AnimatedPath variant="connector" selfAnimated scrub />
            </div>
          </div>
          <ol className="grid min-w-0 flex-1 gap-6" role="list">
            {portfolioData.experience.map((item) => (
              <li
                key={item.id}
                data-experience-card
                data-card="experience"
                data-card-motion-managed="true"
              >
                <ScrollReveal
                  preset="scale"
                  className="premium-card p-5 sm:p-8 lg:p-10"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border-subtle pb-6">
                    <div className="flex min-w-0 items-start gap-4">
                      <span
                        className="grid size-11 shrink-0 place-items-center border border-border-accent text-accent-light"
                        aria-hidden="true"
                      >
                        <Briefcase size={18} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="h3 text-primary">{item.role}</h3>
                        <p className="mt-1 text-body-large text-accent-light">
                          {item.company}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                      {item.period}
                    </p>
                  </div>
                  <StaggerReveal cardPreset="editorial" delay={0.08}>
                    <ul
                      className="mt-6 grid gap-3 text-body text-secondary"
                      role="list"
                    >
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-accent"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </StaggerReveal>
                  <StaggerReveal cardPreset="tech" delay={0.14}>
                    <ul
                      className="mt-7 flex flex-wrap gap-2"
                      aria-label={`${item.company} technologies`}
                      role="list"
                    >
                      {item.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="border border-border-subtle px-3 py-1 text-xs font-medium text-primary"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </StaggerReveal>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
