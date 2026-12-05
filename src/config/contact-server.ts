import "server-only";
import { siteOrigin } from "./contact";
import { emailConfiguration } from "@/lib/email/resend";
import { rateConfiguration } from "@/lib/security/rate-limit";

export function getDeliveryConfiguration(
  env: Readonly<Record<string, string | undefined>> = process.env,
) {
  const origin = siteOrigin(env);
  const email = emailConfiguration(env);
  const rate = rateConfiguration(env);
  return email && rate && (env.NODE_ENV !== "production" || origin)
    ? { origin, email, rate }
    : undefined;
}
