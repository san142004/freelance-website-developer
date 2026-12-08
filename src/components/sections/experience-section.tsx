"use client";

import { SectionBackground } from "@/components/animations/section-background";
import { useRef } from "react";
import { Briefcase } from "lucide-react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { portfolioData } from "@/data/portfolio";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";

export function ExperienceSection({
  surface = "page",
}: {
  surface?: "page" | "secondary";
}) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!ref.current || reducedMotion) return;
      const cards = ref.current.querySelectorAll("[data-experience-card]");
      if (!cards.length) return;
      gsap.from(cards, {
        y: 22,
        opacity: 0.6,
        duration: 0.7,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: ref.current,
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: ref, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  return (
    <Section
      id="experience"
      ref={ref}
      surface={surface}
      className="relative isolate"
    >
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
        <ol className="mt-12 grid gap-6" role="list">
          {portfolioData.experience.map((item) => (
            <li
              key={item.id}
              data-experience-card
              data-card="experience"
              data-card-motion-managed="true"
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
                  <div>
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
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
