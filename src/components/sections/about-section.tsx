"use client";

import { OrbitalBackground } from "@/components/animations/orbital-background";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { ScrollReveal } from "@/components/animations/scroll/scroll-reveal";
import { ProfileImage } from "@/components/about/profile-image";
import { DeveloperIntro } from "@/components/about/developer-intro";
import { DeveloperValues } from "@/components/about/developer-values";
import { ResumeButton } from "@/components/about/resume-button";

export function AboutSection({ preview = false }: { preview?: boolean }) {
  return (
    <Section
      id="about"
      surface="secondary"
      className="relative overflow-hidden"
    >
      <OrbitalBackground />
      <Container>
        <div data-about-heading>
          <SectionHeading
            eyebrow="01 — About me"
            title={
              <>
                Beyond the Code. Building{" "}
                <span className="text-accent-light">Digital Experiences.</span>
              </>
            }
            level={2}
          />
        </div>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[0.78fr_1.22fr]">
          <ProfileImage />
          <ScrollReveal preset="editorial-up" delay={0.06}>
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
          </ScrollReveal>
        </div>
        <div className="mt-16">
          <DeveloperValues />
        </div>
      </Container>
    </Section>
  );
}
