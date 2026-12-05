import { HeroSection } from "@/components/sections/hero-section";
import { IntroMarquee } from "@/components/sections/intro-marquee";
import { AboutSection } from "@/components/sections/about-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ServicesSection } from "@/components/sections/services-section";

import { SelectedProjects } from "@/components/sections/selected-projects";

import { WorkProcess } from "@/components/sections/work-process";
import { PricingSection } from "@/components/sections/pricing-section";
import { FaqSection } from "@/components/sections/faq-section";

import { ContactSection } from "@/components/sections/contact-section";

import { ScrollStorytelling } from "@/components/animations/scroll-storytelling";
import { SectionTransition } from "@/components/animations/section-transition";

export default function Home() {
  return (
    <main id="main-content">
      <HeroSection />
      <IntroMarquee />
      <ScrollStorytelling>
        <SelectedProjects />
        <AboutSection />
        <ServicesSection />
        <SkillsSection />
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
