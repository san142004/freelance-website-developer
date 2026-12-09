import { SectionBackground } from "@/components/animations/section-background";
import { AnimatedPath } from "@/components/animations/svg/animated-path";
import { CharacterReveal } from "@/components/animations/typography/character-reveal";
import { LineReveal } from "@/components/animations/typography/line-reveal";
import { WordReveal } from "@/components/animations/typography/word-reveal";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { PricingCard } from "@/components/pricing/pricing-card";
import { CustomQuote } from "@/components/pricing/custom-quote";
import { publicPricingPackages } from "@/data/pricing";

export function PricingSection() {
  return (
    <Section id="pricing" className="engagement-section" aria-label="Pricing">
      <SectionBackground variant="pricing" />
      <Container>
        <header className="engagement-intro">
          <CharacterReveal as="p" className="eyebrow" once>
            Investment
          </CharacterReveal>
          <LineReveal as="h2" className="project-display" masked once>
            Exceptional Quality <em>Thoughtful Pricing</em>
          </LineReveal>
          <WordReveal as="p" className="project-lede" once>
            Flexible website scopes, with costs agreed in the proposal.
          </WordReveal>
        </header>
        <div className="mb-10" aria-hidden="true">
          <AnimatedPath variant="horizontal" selfAnimated once />
        </div>
        <div className="pricing-grid">
          {publicPricingPackages.map((item) => (
            <PricingCard key={item.id} item={item} compact />
          ))}
        </div>
        <CustomQuote />
      </Container>
    </Section>
  );
}
