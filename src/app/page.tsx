import type { Metadata } from "next";
import { createPageMetadata, getSeoConfig } from "@/config/seo";
import {
  buildPersonSchema,
  buildServicesSchema,
  buildWebSiteSchema,
} from "@/lib/seo/structured-data";
import { StructuredData } from "@/components/seo/structured-data";
import { HeroSection } from "@/components/sections/hero-section";
import { IntroMarquee } from "@/components/sections/intro-marquee";
import { AboutSection } from "@/components/sections/about-section";
import { EducationSection } from "@/components/sections/education-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ServicesSection } from "@/components/sections/services-section";

import { SelectedProjects } from "@/components/sections/selected-projects";

import { WorkProcess } from "@/components/sections/work-process";
import { PricingSection } from "@/components/sections/pricing-section";
import { FaqSection } from "@/components/sections/faq-section";

import { ContactSection } from "@/components/sections/contact-section";

import { ScrollStorytelling } from "@/components/animations/scroll-storytelling";
import { SectionTransition } from "@/components/animations/section-transition";

const seo = getSeoConfig();

export const metadata: Metadata = createPageMetadata({
  title: seo.defaultTitle,
  description: seo.defaultDescription,
  pathname: "/",
});

export default function Home() {
  return (
    <main id="main-content">
      <StructuredData
        data={[
          buildWebSiteSchema(),
          buildPersonSchema(),
          buildServicesSchema(),
        ]}
      />
      <HeroSection />
      <IntroMarquee />
      <ScrollStorytelling>
        <AboutSection />
        <ExperienceSection />
        <SelectedProjects />
        <SkillsSection />
        <ServicesSection />
        <EducationSection />
        <SectionTransition />
        <WorkProcess />
        <PricingSection />
        <FaqSection />
        <SectionTransition variant="sheen" />
        <ContactSection />
      </ScrollStorytelling>
    </main>
  );
}
