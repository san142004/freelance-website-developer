import type { Metadata } from "next";
import { ArrowDown } from "lucide-react";
import { createPageMetadata } from "@/config/seo";
import {
  buildBreadcrumbSchema,
  buildServicesSchema,
} from "@/lib/seo/structured-data";
import { StructuredData } from "@/components/seo/structured-data";
import { publishedServices } from "@/data/services";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { ServiceAccordion } from "@/components/services/service-accordion";
import { ServiceCard } from "@/components/services/service-card";
import { ServiceInquiry } from "@/components/services/service-cta";
import { FlowingLines } from "@/components/animations/flowing-lines";

export const metadata: Metadata = createPageMetadata({
  title: "Services | Sanchit Pawar",
  description:
    "Explore frontend website development, React.js and Next.js applications, full-stack web solutions, landing pages, redesigns, and 3D UI services.",
  pathname: "/services",
});

export default function ServicesPage() {
  return (
    <main id="main-content" className="pt-20">
      <StructuredData
        data={[
          buildServicesSchema(),
          buildBreadcrumbSchema([
            { name: "Home", pathname: "/" },
            { name: "Services", pathname: "/services" },
          ]),
        ]}
      />
      <Section className="services-page-hero relative overflow-hidden">
        <FlowingLines />
        <Container className="relative z-10">
          <SectionHeading
            eyebrow="Freelance services"
            title={
              <>
                Digital Experiences. Built Around{" "}
                <span className="service-heading-accent">Your Business.</span>
              </>
            }
            level={1}
            description="Explore ways to shape a thoughtful website or application around your goals, audience, and project requirements."
          />
          <a className="service-index-link" href="#service-overview">
            <span>Explore the services</span>
            <ArrowDown aria-hidden="true" size={17} />
          </a>
        </Container>
      </Section>
      <Section
        id="service-overview"
        surface="secondary"
        className="services-overview-section"
      >
        <Container>
          <SectionHeading
            eyebrow="The offering"
            title="A considered digital foundation."
            level={2}
            description="Each engagement is shaped around the agreed scope. Select a service to review potential deliverables and relevant technologies."
          />
          <div className="mt-12">
            <ServiceAccordion services={publishedServices} compact eagerFirst />
          </div>
        </Container>
      </Section>
      <Section className="services-detail-section">
        <Container>
          <SectionHeading
            eyebrow="Explore in detail"
            title="Services, with scope in view."
            level={2}
            description="Deliverables below are possibilities to discuss and refine for each project, not fixed package inclusions."
          />
          <div className="services-card-grid">
            {publishedServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <ServiceInquiry />
        </Container>
      </Section>
    </main>
  );
}
