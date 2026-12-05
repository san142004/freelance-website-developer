import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ContactBackground } from "@/components/animations/contact-background";
import { Container } from "@/components/layout/Container";
import {
  budgetOptions,
  packageOptions,
  serviceOptions,
  timelineOptions,
} from "@/lib/contact/options";
import { ContactPreviewControls } from "./preview-controls";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function ContactPreview() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <main id="main-content" className="project-page contact-section">
      <ContactBackground />
      <Container className="contact-layout">
        <header>
          <p className="eyebrow">Development Preview</p>
          <h1 className="project-display">
            Contact and <em>Footer</em>
          </h1>
          <p className="project-lede">
            Submission responses are simulated here. The preview does not send
            email.
          </p>
        </header>
        <ContactPreviewControls
          source="contact"
          selection={{ service: "business-websites", package: "business" }}
          initialValues={{
            name: "Preview Visitor",
            email: "visitor@example.test",
            budget: "custom-quote",
            description:
              "A development-only example for checking form behavior.",
            privacy: true,
          }}
          services={serviceOptions}
          packages={packageOptions}
          budgets={budgetOptions}
          timelines={timelineOptions}
        />
      </Container>
    </main>
  );
}
