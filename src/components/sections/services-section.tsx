import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { publishedServices } from "@/data/services";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { ServiceAccordion } from "@/components/services/service-accordion";
import { FlowingLines } from "@/components/animations/flowing-lines";

export function ServicesSection() {
  return (
    <Section
      id="services"
      className="services-section relative overflow-hidden"
    >
      <FlowingLines />
      <Container className="relative z-10">
        <div className="services-intro-grid">
          <SectionHeading
            eyebrow="03 — What I do"
            title={
              <>
                Digital Solutions.{" "}
                <span className="service-heading-accent">Crafted for You.</span>
              </>
            }
            level={2}
          />
          <p className="max-w-lg text-body text-secondary">
            Modern, responsive and interactive web experiences, shaped around
            your business goals.
          </p>
        </div>
        <div className="mt-12 lg:mt-16">
          <ServiceAccordion services={publishedServices} compact />
        </div>
        <Link className="service-index-link" href="/services">
          <span>Explore all services</span>
          <ArrowUpRight aria-hidden="true" size={18} />
        </Link>
      </Container>
    </Section>
  );
}
