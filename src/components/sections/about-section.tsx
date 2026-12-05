"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { ProfileImage } from "@/components/about/profile-image";
import { DeveloperIntro } from "@/components/about/developer-intro";
import { DeveloperValues } from "@/components/about/developer-values";
import { ResumeButton } from "@/components/about/resume-button";

export function AboutSection({ preview = false }: { preview?: boolean }) {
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
        .from("[data-about-eyebrow]", {
          y: 12,
          opacity: 0.58,
          immediateRender: false,
          duration: 0.4,
        })
        .from("[data-about-heading]", {
          y: 24,
          opacity: 0.58,
          immediateRender: false,
          duration: 0.8,
        })
        .from("[data-about-intro]", {
          y: 20,
          opacity: 0.58,
          immediateRender: false,
          duration: 0.6,
        })
        .from("[data-developer-value]", {
          y: 16,
          opacity: 0.58,
          duration: 0.5,
          stagger: 0.06,
        });
    },
    { scope: ref, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  return (
    <Section
      id="about"
      ref={ref}
      surface="secondary"
      className="relative overflow-hidden"
    >
      <Container>
        <div data-about-eyebrow>
          <p className="eyebrow">01 — About me</p>
        </div>
        <div data-about-heading>
          <SectionHeading
            title={
              <>
                Beyond the Code. Building{" "}
                <span className="text-accent-light">Digital Experiences.</span>
              </>
            }
            level={2}
            className="mt-5"
          />
        </div>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[0.78fr_1.22fr]">
          <ProfileImage />
          <div data-about-intro>
            <DeveloperIntro />
            <div className="mt-8 flex flex-wrap gap-4">
              <ResumeButton preview={preview} />
              {!preview ? (
                <Link
                  href="/about"
                  className="inline-flex min-h-12 items-center gap-2 rounded-sm border border-border-subtle px-5 text-sm font-semibold text-primary"
                >
                  Learn more
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          </div>
        </div>
        <div className="mt-16">
          <DeveloperValues />
        </div>
      </Container>
    </Section>
  );
}
