import { HeroSection } from "@/components/sections/hero-section";
import { IntroMarquee } from "@/components/sections/intro-marquee";
import { AboutSection } from "@/components/sections/about-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ServicesSection } from "@/components/sections/services-section";

export default function Home() {
  return (
    <main id="main-content">
      <HeroSection />
      <IntroMarquee />
      <AboutSection />
      <ServicesSection />
      <SkillsSection />
    </main>
  );
}
