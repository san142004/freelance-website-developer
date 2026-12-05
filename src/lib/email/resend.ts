import "server-only";
import { Resend } from "resend";
import { contactEmail } from "@/lib/validation/contact";

export function emailConfiguration(
  env: Readonly<Record<string, string | undefined>> = process.env,
) {
  const from = contactEmail.safeParse(env.CONTACT_FROM_EMAIL);
  const to = contactEmail.safeParse(env.CONTACT_TO_EMAIL);
  const apiKey = env.RESEND_API_KEY?.trim();
  if (!apiKey || !from.success || !to.success) return undefined;
  return {
    from: from.data,
    to: to.data,
    apiKey,
    confirmation: env.CONTACT_CONFIRMATION_ENABLED === "true",
  };
}
export type EmailConfiguration = NonNullable<
  ReturnType<typeof emailConfiguration>
>;
export function resendClient(config: EmailConfiguration) {
  return new Resend(config.apiKey);
}
