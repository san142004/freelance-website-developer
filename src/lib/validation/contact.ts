import { z } from "zod";
import type { InquiryOption } from "@/lib/contact/options";

const oneLine = z
  .string()
  .trim()
  .regex(/^[^\r\n\u0000]*$/, "Use a single line.");
const optional = (schema: z.ZodType<string>) =>
  z.preprocess(
    (value) => (typeof value === "string" && !value.trim() ? undefined : value),
    schema.optional(),
  );
export const contactEmail = oneLine.pipe(
  z.email("Enter a valid email address.").max(254),
);

export function createContactSchema(
  services: readonly InquiryOption[],
  packages: readonly InquiryOption[],
  budgets: readonly InquiryOption[],
  timelines: readonly InquiryOption[],
) {
  const choice = (list: readonly InquiryOption[], message: string) =>
    z
      .string()
      .max(80)
      .refine((value) => list.some((item) => item.value === value), message);
  return z.strictObject({
    name: oneLine.pipe(z.string().min(2, "Enter your full name.").max(100)),
    email: contactEmail,
    phone: optional(
      oneLine.pipe(
        z
          .string()
          .max(32)
          .regex(/^\+?[\d(). -]{6,32}$/, "Enter a valid phone number.")
          .refine(
            (value) => value.replace(/\D/g, "").length >= 6,
            "Enter a valid phone number.",
          ),
      ),
    ),
    business: optional(oneLine.pipe(z.string().max(150))),
    website: optional(
      oneLine.pipe(z.url({ protocol: /^https?$/ }).max(500)).refine((value) => {
        try {
          const url = new URL(value);
          return !url.username && !url.password;
        } catch {
          return false;
        }
      }, "Enter an HTTP or HTTPS website URL."),
    ),
    service: choice(services, "Choose a project type."),
    package: optional(choice(packages, "Choose an available package.")),
    budget: choice(budgets, "Choose an estimated budget."),
    timeline: optional(choice(timelines, "Choose a timeline preference.")),
    description: z
      .string()
      .trim()
      .min(20, "Enter at least 20 characters about your project.")
      .max(3000)
      .refine(
        (value) => !value.includes("\u0000"),
        "Remove unsupported characters.",
      ),
    privacy: z.literal(true, {
      error: "Acknowledge the privacy notice to continue.",
    }),
    companyUrl: z.string().max(200).optional(),
    source: z.enum(["home", "contact"]),
    submissionId: z.uuid(),
    submittedAt: z.iso.datetime(),
  });
}
export type ContactInquiry = z.infer<ReturnType<typeof createContactSchema>>;
export type ContactFieldErrors = Record<string, string>;
export type ContactResponse =
  | { ok: true; reference: string }
  | {
      ok: false;
      code:
        | "invalid"
        | "too-large"
        | "unsupported"
        | "limited"
        | "unavailable"
        | "error";
      message: string;
      fields?: ContactFieldErrors;
      retryAfter?: number;
    };

export function fieldErrors(error: z.ZodError) {
  const fields: ContactFieldErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (typeof field === "string") fields[field] ??= issue.message;
  }
  return fields;
}
