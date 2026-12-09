import { ContactBackground } from "@/components/animations/contact-background";
import { ScrollReveal } from "@/components/animations/scroll/scroll-reveal";
import { AnimatedPath } from "@/components/animations/svg/animated-path";
import { CharacterReveal } from "@/components/animations/typography/character-reveal";
import { LineReveal } from "@/components/animations/typography/line-reveal";
import { WordReveal } from "@/components/animations/typography/word-reveal";
import { ContactInfo } from "@/components/contact/contact-info";
import { InquiryForm } from "@/components/contact/inquiry-form";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { getPublicContact } from "@/config/contact";

export function ContactSection() {
  return (
    <Section
      id="contact"
      className="contact-section"
      aria-labelledby="home-contact-heading"
    >
      <ContactBackground />
      <Container className="contact-layout">
        <header>
          <CharacterReveal as="p" className="eyebrow" once>
            Get in Touch
          </CharacterReveal>
          <div id="home-contact-heading">
            <LineReveal as="h2" className="project-display" masked once>
              Create Something <em>Exceptional</em>
            </LineReveal>
          </div>
          <WordReveal as="p" className="project-lede" once>
            Share your goals, scope, and budget to start a conversation about
            your website.
          </WordReveal>
          <div className="my-6" aria-hidden="true">
            <AnimatedPath variant="horizontal" selfAnimated once />
          </div>
          <ScrollReveal preset="editorial-up">
            <ContactInfo config={getPublicContact()} />
          </ScrollReveal>
        </header>
        <ScrollReveal preset="scale" delay={0.08}>
          <InquiryForm source="home" />
        </ScrollReveal>
      </Container>
    </Section>
  );
}
