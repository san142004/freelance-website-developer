import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { ProfileImage } from "@/components/about/profile-image";
import { DeveloperIntro } from "@/components/about/developer-intro";
import { DeveloperValues } from "@/components/about/developer-values";
import { ResumeButton } from "@/components/about/resume-button";
import { SkillGrid } from "@/components/skills/skill-grid";

export const metadata: Metadata = {
  title: "About | Royal Portfolio",
  description:
    "About the independent creative web developer behind Royal Portfolio.",
};

export default function AboutPage() {
  return (
    <main id="main-content" className="pt-20">
      <Section surface="secondary">
        <Container>
          <SectionHeading
            eyebrow="About the developer"
            title={
              <>
                Creative development with clarity and{" "}
                <span className="text-accent-light">purpose.</span>
              </>
            }
            level={1}
            description="A detailed introduction to the approach, interests and technology interests represented in this portfolio."
          />
          <div className="mt-14 grid items-start gap-12 lg:grid-cols-[0.72fr_1.28fr]">
            <ProfileImage />
            <DeveloperIntro />
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <ResumeButton />
            <Link
              href="/#skills"
              className="inline-flex min-h-12 items-center gap-2 rounded-sm border border-border-subtle px-5 text-sm font-semibold text-primary"
            >
              View skills
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="project-action" href="/contact">
              Discuss a Project
            </Link>
          </div>
        </Container>
      </Section>
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Working principles"
            title="Developer values."
            level={2}
          />
          <div className="mt-10">
            <DeveloperValues />
          </div>
        </Container>
      </Section>
      <Section surface="secondary">
        <Container>
          <SectionHeading
            eyebrow="Technology stack"
            title="Tools and technologies."
            level={2}
          />
          <p className="mt-5 max-w-xl text-body text-secondary">
            Candidate technologies remain explicitly labeled until personally
            confirmed.
          </p>
          <div className="mt-10">
            <SkillGrid />
          </div>
        </Container>
      </Section>
    </main>
  );
}
