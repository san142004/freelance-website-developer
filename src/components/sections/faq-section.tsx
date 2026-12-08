import { SectionBackground } from "@/components/animations/section-background";
import Link from "next/link";
import { TextReveal } from "@/components/animations/text-reveal";
import { FaqFilter } from "@/components/faq/faq-filter";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { publishedFaq } from "@/data/faq";

export function FaqSection() {
  return (
    <Section
      id="faq"
      className="engagement-section"
      aria-label="Frequently asked questions"
    >
      <SectionBackground variant="faq" />
      <Container className="faq-layout">
        <header>
          <p className="eyebrow">Frequently Asked Questions</p>
          <TextReveal as="h2" className="project-display">
            Your Questions <em>Answered</em>
          </TextReveal>
          <p className="project-lede">
            What to expect before, during and after a website project.
          </p>
          <Link className="project-action" href="/contact">
            Ask about your project
          </Link>
        </header>
        <FaqFilter
          entries={publishedFaq.filter((entry) => entry.featured).slice(0, 8)}
        />
      </Container>
    </Section>
  );
}
