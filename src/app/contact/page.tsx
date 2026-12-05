import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { createPageMetadata } from "@/config/seo";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { StructuredData } from "@/components/seo/structured-data";
import { ContactBackground } from "@/components/animations/contact-background";
import { ContactInfo } from "@/components/contact/contact-info";
import { InquiryForm } from "@/components/contact/inquiry-form";
import { Container } from "@/components/layout/Container";
import { getPublicContact } from "@/config/contact";
import { getInquirySelection } from "@/lib/contact/options";

const title = "Contact | Sanchit Pawar";
const description =
  "Share your website requirements, budget and timeline for a scoped project inquiry.";
export const metadata: Metadata = createPageMetadata({
  title,
  description,
  pathname: "/contact",
});
type Params = Promise<Record<string, string | string[] | undefined>>;

async function SelectedInquiry({ searchParams }: { searchParams: Params }) {
  const selection = getInquirySelection(await searchParams);
  return (
    <InquiryForm
      key={JSON.stringify(selection)}
      source="contact"
      selection={selection}
    />
  );
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Params;
}) {
  return (
    <main className="project-page contact-section" id="main-content">
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: "Home", pathname: "/" },
          { name: "Contact", pathname: "/contact" },
        ])}
      />
      <ContactBackground />
      <Container className="contact-layout">
        <header>
          <p className="eyebrow">Project Inquiries</p>
          <h1 className="project-display">
            Every Great Project Starts With a <em>Conversation</em>
          </h1>
          <p className="project-lede">{description}</p>
          <ContactInfo config={getPublicContact()} />
          <Link className="project-action" href="/#faq">
            Read the project FAQ
          </Link>
        </header>
        <Suspense
          fallback={
            <p role="status" className="contact-notice">
              Loading the inquiry form…
            </p>
          }
        >
          <SelectedInquiry searchParams={searchParams} />
        </Suspense>
      </Container>
    </main>
  );
}
