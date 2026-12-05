import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { WorkProcess } from "@/components/sections/work-process";
import { PricingSection } from "@/components/sections/pricing-section";
import { FaqSection } from "@/components/sections/faq-section";
import { PricingCard } from "@/components/pricing/pricing-card";
import { PricingComparison } from "@/components/pricing/pricing-comparison";
import { FaqFilter } from "@/components/faq/faq-filter";
import { publishedFaq } from "@/data/faq";

export default async function PreviewPage() {
  if (process.env.NODE_ENV === "production") notFound();
  const { previewPackages } = await import("./fixtures");
  return (
    <main id="main-content" className="project-page">
      <Container>
        <p className="eyebrow">Development Preview</p>
        <h1 className="project-display">Process, Pricing and FAQ</h1>
      </Container>
      <WorkProcess />
      <PricingSection />
      <Container>
        <section className="pricing-chapter">
          <h2 className="h2">Approved Display Simulation</h2>
          <p>
            Provisional development fixtures. These amounts are for testing the
            display.
          </p>
          <div className="pricing-grid">
            {previewPackages.map((item) => (
              <PricingCard key={item.id} item={item} />
            ))}
          </div>
          <PricingComparison items={previewPackages} />
        </section>
        <section className="pricing-chapter">
          <h2 className="h2">All FAQ Categories</h2>
          <FaqFilter entries={publishedFaq} />
        </section>
      </Container>
      <FaqSection />
      <WorkProcess staticMotion />
    </main>
  );
}
