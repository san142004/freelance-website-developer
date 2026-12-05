import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { ContactBackground } from "@/components/animations/contact-background";
import { ContactInfo } from "@/components/contact/contact-info";
import { InquiryForm } from "@/components/contact/inquiry-form";
import { Container } from "@/components/layout/Container";
import { getPublicContact, siteOrigin } from "@/config/contact";
import { getInquirySelection } from "@/lib/contact/options";

const title = "Contact | Royal Portfolio";
const description =
  "Share your website requirements, budget and timeline for a scoped project inquiry.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
  alternates: siteOrigin()
    ? { canonical: `${siteOrigin()}/contact` }
    : undefined,
};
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
