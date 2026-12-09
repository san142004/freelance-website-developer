"use client";

import { SectionBackground } from "@/components/animations/section-background";
import { StaggerReveal } from "@/components/animations/scroll/scroll-stagger";
import { AnimatedPath } from "@/components/animations/svg/animated-path";
import { Award, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";

export function EducationSection({
  surface = "secondary",
}: {
  surface?: "page" | "secondary";
}) {
  return (
    <Section id="education" surface={surface} className="relative isolate">
      <SectionBackground variant="education" />
      <Container>
        <SectionHeading
          eyebrow="Academic & Training"
          title={
            <>
              Education &{" "}
              <span className="text-accent-light">Certification.</span>
            </>
          }
          level={2}
        />
        <div className="mt-8" aria-hidden="true">
          <AnimatedPath variant="horizontal" selfAnimated once />
        </div>
        <StaggerReveal cardPreset="editorial" className="mt-10">
          <div className="grid gap-6 md:grid-cols-2">
            {portfolioData.educationAndCertifications.map((item) => {
              const Icon = item.kind === "Education" ? GraduationCap : Award;
              return (
                <article
                  key={item.id}
                  data-education-card
                  data-card="education"
                  data-card-motion-managed="true"
                  className="premium-card flex flex-col justify-between p-5 sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <p className="eyebrow">{item.kind}</p>
                      <span
                        className="grid size-10 place-items-center border border-border-subtle text-accent-light"
                        aria-hidden="true"
                      >
                        <Icon size={18} />
                      </span>
                    </div>
                    <h3 className="h3 mt-5 text-primary">{item.title}</h3>
                    <p className="mt-2 text-body text-secondary">
                      {item.institution}
                    </p>
                  </div>
                  <p className="mt-6 border-t border-border-subtle pt-4 text-xs font-semibold tracking-[0.14em] text-accent-light uppercase">
                    {item.period}
                  </p>
                </article>
              );
            })}
          </div>
        </StaggerReveal>
      </Container>
    </Section>
  );
}
