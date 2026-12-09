import { SectionBackground } from "@/components/animations/section-background";
import Link from "next/link";
import { CharacterReveal } from "@/components/animations/typography/character-reveal";
import { LineReveal } from "@/components/animations/typography/line-reveal";
import { WordReveal } from "@/components/animations/typography/word-reveal";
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
          <CharacterReveal as="p" className="eyebrow" once>
            Frequently Asked Questions
          </CharacterReveal>
          <LineReveal as="h2" className="project-display" masked once>
            Your Questions <em>Answered</em>
          </LineReveal>
          <WordReveal as="p" className="project-lede" once>
            What to expect before, during and after a website project.
          </WordReveal>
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
