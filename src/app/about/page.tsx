import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { createPageMetadata } from "@/config/seo";
import {
  buildBreadcrumbSchema,
  buildProfilePageSchema,
} from "@/lib/seo/structured-data";
import { StructuredData } from "@/components/seo/structured-data";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { ProfileImage } from "@/components/about/profile-image";
import { DeveloperIntro } from "@/components/about/developer-intro";
import { DeveloperValues } from "@/components/about/developer-values";
import { ResumeButton } from "@/components/about/resume-button";
import { EducationSection } from "@/components/sections/education-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { SkillGrid } from "@/components/skills/skill-grid";

export const metadata: Metadata = createPageMetadata({
  title: "About | Sanchit Pawar",
  description:
    "About Sanchit Pawar, Frontend & React.js Developer in Thane, Maharashtra, India — internship experience at BrightWave Software, education, and technical focus.",
  pathname: "/about",
});

export default function AboutPage() {
  return (
    <main id="main-content" className="pt-20">
      <StructuredData
        data={[
          buildProfilePageSchema(),
          buildBreadcrumbSchema([
            { name: "Home", pathname: "/" },
            { name: "About", pathname: "/about" },
          ]),
        ]}
      />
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
            description="Frontend Developer specializing in React.js, Next.js, TypeScript, and modern CSS frameworks."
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
      <ExperienceSection />
      <EducationSection />
      <Section surface="secondary">
        <Container>
          <SectionHeading
            eyebrow="Technology stack"
            title="Tools and technologies."
            level={2}
          />
          <p className="mt-5 max-w-xl text-body text-secondary">
            Core frontend, styling, API integration, and tooling skills, with
            GSAP honestly marked as currently learning.
          </p>
          <div className="mt-10">
            <SkillGrid />
          </div>
        </Container>
      </Section>
    </main>
  );
}
