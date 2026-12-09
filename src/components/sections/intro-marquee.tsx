"use client";

import { VelocityMarquee } from "@/components/animations/typography/velocity-marquee";

const phrases = [
  { id: "web-dev", label: "WEB DEVELOPMENT" },
  { id: "creative-design", label: "CREATIVE DESIGN" },
  { id: "digital-exp", label: "DIGITAL EXPERIENCES" },
  { id: "responsive-web", label: "RESPONSIVE WEBSITES" },
  { id: "fullstack", label: "FULL-STACK SOLUTIONS" },
] as const;

export function IntroMarquee() {
  return (
    <VelocityMarquee
      as="section"
      id="intro-marquee"
      items={phrases}
      ariaLabel="Areas of expertise"
      containerClassName="intro-marquee overflow-hidden border-y border-border-accent bg-background"
      trackClassName="intro-marquee-track"
      itemClassName="intro-marquee-item"
      starClassName="intro-marquee-star"
    />
  );
}
