import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { getPublicContact, siteOrigin } from "@/config/contact";

const title = "Privacy Policy | Royal Portfolio";
const description =
  "Draft privacy notice describing the portfolio’s project inquiry and rate-limiting practices.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
  robots: { index: false, follow: true },
  alternates: siteOrigin()
    ? { canonical: `${siteOrigin()}/privacy-policy` }
    : undefined,
};

export default function PrivacyPolicy() {
  const config = getPublicContact();
  return (
    <main className="project-page" id="main-content">
      <Container>
        <p className="eyebrow">Draft for review</p>
        <h1 className="project-display">
          Privacy <em>Policy</em>
        </h1>
        <p className="project-lede">
          Updated <time dateTime="2026-12-05">5 December 2026</time>
        </p>
        <div className="privacy-copy">
          <section>
            <h2>Information you provide</h2>
            <p>
              The form collects your name, email, project type, budget,
              description and privacy acknowledgment. You can also provide a
              phone number, business name, website, package and timeline. The
              portfolio uses this information to review and respond to your
              inquiry.
            </p>
          </section>
          <section>
            <h2>Delivery and abuse prevention</h2>
            <p>
              When delivery is configured, Resend processes notification emails
              and can deliver an optional transactional confirmation. Upstash
              Redis stores short-lived request counters. Where a trusted client
              identity is available, a keyed hash is used for the counter.
              Confirmation limits use a keyed hash of the email address. The
              rate-limit store receives neither the inquiry content nor raw IP
              addresses.
            </p>
          </section>
          <section>
            <h2>Retention and security</h2>
            <p>
              The application has no inquiry database. Inquiries may be retained
              in the receiving mailbox and email service. The owner needs to
              confirm mailbox and provider retention practices before launch.
              The production form uses HTTPS and limits message size and
              delivery requests.
            </p>
          </section>
          <section>
            <h2>Cookies and external links</h2>
            <p>
              The inquiry form does not add tracking cookies. The interface uses
              session storage for the introductory animation. Visiting an
              external link such as WhatsApp takes you to a service with its own
              privacy terms.
            </p>
          </section>
          <section>
            <h2>Privacy requests</h2>
            {config.email ? (
              <p>
                Contact <a href={`mailto:${config.email}`}>{config.email}</a> to
                ask about access, correction, or deletion of inquiry
                information.
              </p>
            ) : (
              <p>
                A verified privacy contact is pending. The owner’s legal
                identity, applicable privacy rights, and request-handling
                process need review before publication.
              </p>
            )}
          </section>
          <Link className="project-action" href="/contact">
            Back to Contact
          </Link>
        </div>
      </Container>
    </main>
  );
}
