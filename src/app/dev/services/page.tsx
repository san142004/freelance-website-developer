import { notFound } from "next/navigation";
import { publishedServices } from "@/data/services";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ServiceAccordion } from "@/components/services/service-accordion";
import { ServiceCard } from "@/components/services/service-card";
import { FlowingLines } from "@/components/animations/flowing-lines";
import { ServicePreview } from "@/components/services/service-preview";
import { ServicePreviewControls } from "@/components/services/service-preview-controls";

export default function ServicesPreviewPage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main id="main-content" className="pt-20">
      <Section className="relative overflow-hidden">
        <FlowingLines />
        <Container className="relative z-10">
          <p className="eyebrow">Development preview · Services</p>
          <h1 className="h1 mt-4">Service interactions</h1>
          <p className="mt-5 max-w-2xl text-body text-secondary">
            Sample content for reviewing the accordion, image states, editorial
            cards, and reduced-motion presentation.
          </p>
          <a className="service-index-link" href="#preview-accordion">
            Skip to accordion
          </a>
          <ServicePreviewControls />
        </Container>
      </Section>
      <Section id="preview-accordion" surface="secondary">
        <Container>
          <h2 className="h2">Interactive service accordion</h2>
          <div className="mt-10">
            <ServiceAccordion services={publishedServices} />
          </div>
        </Container>
      </Section>
      <Section>
        <Container>
          <h2 className="h2">Service card variant</h2>
          <div className="services-card-grid">
            <ServiceCard service={publishedServices[0]} />
          </div>
          <div className="dev-fallback-sample">
            <p className="eyebrow">Missing image fallback</p>
            <div className="mt-4 max-w-md">
              <ServicePreview
                service={{
                  previewImage: "/services/missing-preview-sample.svg",
                  imageAlt: "Missing service preview fallback sample",
                  shortTitle: "Fallback preview",
                }}
              />
            </div>
          </div>
          <div className="services-reduced-preview mt-12">
            <p className="eyebrow">Reduced-motion alternative</p>
            <p className="mt-3 text-body text-secondary">
              All service details and previews remain available without pointer
              effects or entrance animation.
            </p>
          </div>
          <p className="mt-8 text-body-small text-secondary">
            Mobile interaction: tap a numbered service row to expand details and
            see the inline concept image.
          </p>
        </Container>
      </Section>
    </main>
  );
}
