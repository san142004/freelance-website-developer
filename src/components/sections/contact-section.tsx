import { ContactBackground } from "@/components/animations/contact-background";
import { AdvancedTextReveal as TextReveal } from "@/components/animations/advanced-text-reveal";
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
          <p className="eyebrow">Get in Touch</p>
          <div id="home-contact-heading">
            <TextReveal as="h2" className="project-display">
              Create Something <em>Exceptional</em>
            </TextReveal>
          </div>
          <p className="project-lede">
            Share your goals, scope, and budget to start a conversation about
            your website.
          </p>
          <ContactInfo config={getPublicContact()} />
        </header>
        <InquiryForm source="home" />
      </Container>
    </Section>
  );
}
