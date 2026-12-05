import "server-only";
import { createHash } from "node:crypto";
import type { ContactInquiry } from "@/lib/validation/contact";
import { projectInquiryEmail } from "@/components/emails/project-inquiry";
import { clientConfirmationEmail } from "@/components/emails/client-confirmation";
import { resendClient, type EmailConfiguration } from "./resend";

export async function sendInquiry(
  inquiry: ContactInquiry,
  config: EmailConfiguration,
  confirmationAllowed: (address: string) => Promise<boolean>,
  client = resendClient(config),
) {
  const digest = createHash("sha256")
    .update(JSON.stringify(inquiry))
    .digest("hex");
  const reference = `RP-${digest.slice(0, 16).toUpperCase()}`;
  try {
    const result = await client.emails.send(
      {
        ...projectInquiryEmail(inquiry, reference),
        from: config.from,
        to: [config.to],
        replyTo: inquiry.email,
      },
      {
        idempotencyKey: `portfolio-inquiry/${digest}`,
        signal: AbortSignal.timeout(8000),
      },
    );
    if (result.error || !result.data?.id) return undefined;
  } catch {
    return undefined;
  }

  if (config.confirmation) {
    try {
      if (await confirmationAllowed(inquiry.email)) {
        await client.emails.send(
          {
            ...clientConfirmationEmail(reference),
            from: config.from,
            to: [inquiry.email],
          },
          {
            idempotencyKey: `portfolio-confirmation/${digest}`,
            signal: AbortSignal.timeout(5000),
          },
        );
      }
    } catch {
      // The inquiry has already been accepted. Confirmation is best-effort.
    }
  }
  return reference;
}
