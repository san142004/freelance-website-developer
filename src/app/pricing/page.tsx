import type { Metadata } from "next";
import { createPageMetadata } from "@/config/seo";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { StructuredData } from "@/components/seo/structured-data";
import { Container } from "@/components/layout/Container";
import { GeometricBackground } from "@/components/animations/geometric-background";
import { PricingCard } from "@/components/pricing/pricing-card";
import { PricingComparison } from "@/components/pricing/pricing-comparison";
import { CustomQuote } from "@/components/pricing/custom-quote";
import { FaqAccordion } from "@/components/faq/faq-accordion";
import { publicPricingPackages, pricingAddOns } from "@/data/pricing";
import { publishedFaq } from "@/data/faq";

const title = "Website Pricing | Sanchit Pawar";
const description =
  "Compare website package scopes, optional features and project costs agreed through a written proposal.";
export const metadata: Metadata = createPageMetadata({
  title,
  description,
  pathname: "/pricing",
});

export default function PricingPage() {
  return (
    <main id="main-content" className="project-page engagement-section">
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: "Home", pathname: "/" },
          { name: "Pricing", pathname: "/pricing" },
        ])}
      />
      <GeometricBackground variant="pricing" />
      <Container>
        <header className="engagement-intro">
          <p className="eyebrow">Website Investment</p>
          <h1 className="project-display">
            Digital Excellence <em>Transparent Investment</em>
          </h1>
          <p className="project-lede">{description}</p>
        </header>
        <section id="package-scope" className="pricing-chapter">
          <h2 className="h2">Package Scope</h2>
          <p>
            Pages and features below describe typical scopes. The proposal
            confirms inclusions, exclusions and costs for your project.
          </p>
          <div className="pricing-grid">
            {publicPricingPackages.map((item) => (
              <PricingCard item={item} key={item.id} />
            ))}
          </div>
        </section>
        <section className="pricing-chapter">
          <h2 className="h2">Package Comparison</h2>
          <PricingComparison items={publicPricingPackages} />
        </section>
        <section className="pricing-chapter">
          <h2 className="h2">Optional Add-ons</h2>
          <p>Subject to quotation</p>
          <ul className="pricing-addons" role="list">
            {pricingAddOns.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="pricing-chapter">
          <h2 className="h2">Pricing Questions</h2>
          <FaqAccordion
            entries={publishedFaq.filter(
              (entry) =>
                entry.category === "Pricing" ||
                entry.category === "Hosting and Deployment" ||
                entry.id === "support",
            )}
          />
        </section>
        <CustomQuote onPricingPage />
      </Container>
    </main>
  );
}
