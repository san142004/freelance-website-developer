import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { TextReveal } from "@/components/animations/text-reveal";
import { GeometricBackground } from "@/components/animations/geometric-background";
import { PricingCard } from "@/components/pricing/pricing-card";
import { CustomQuote } from "@/components/pricing/custom-quote";
import { publicPricingPackages } from "@/data/pricing";

export function PricingSection() {
  return (
    <Section id="pricing" className="engagement-section" aria-label="Pricing">
      <GeometricBackground variant="pricing" />
      <Container>
        <header className="engagement-intro">
          <p className="eyebrow">Investment</p>
          <TextReveal as="h2" className="project-display">
            Exceptional Quality <em>Thoughtful Pricing</em>
          </TextReveal>
          <p className="project-lede">
            Flexible website scopes, with costs agreed in the proposal.
          </p>
        </header>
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
