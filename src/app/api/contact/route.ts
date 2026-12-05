import { getDeliveryConfiguration } from "@/config/contact-server";
import { siteOrigin } from "@/config/contact";
import {
  budgetOptions,
  packageOptions,
  serviceOptions,
  timelineOptions,
} from "@/lib/contact/options";
import { sendInquiry } from "@/lib/email/send-inquiry";
import { createRateLimiter, trustedIdentity } from "@/lib/security/rate-limit";
import {
  InvalidBody,
  readContactJson,
  sameOrigin,
  validAttempt,
} from "@/lib/security/spam-protection";
import {
  createContactSchema,
  fieldErrors,
  type ContactResponse,
} from "@/lib/validation/contact";

const schema = createContactSchema(
  serviceOptions,
  packageOptions,
  budgetOptions,
  timelineOptions,
);

function response(body: ContactResponse, status: number) {
  const headers: Record<string, string> = { "Cache-Control": "no-store" };
  if (!body.ok && body.retryAfter)
    headers["Retry-After"] = String(body.retryAfter);
  return Response.json(body, { status, headers });
}
const unavailable = () =>
  response(
    {
      ok: false,
      code: "unavailable",
      message:
        "Online inquiries are currently unavailable. Please try again later.",
    },
    503,
  );

export async function POST(request: Request) {
  if (
    request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  )
    return response(
      {
        ok: false,
        code: "unsupported",
        message: "Submit the inquiry using the contact form.",
      },
      415,
    );
  if (!sameOrigin(request, siteOrigin()))
    return response(
      {
        ok: false,
        code: "invalid",
        message: "Submit the inquiry from this website.",
      },
      400,
    );

  let body: unknown;
  try {
    body = await readContactJson(request);
  } catch (error) {
    const oversized = error instanceof InvalidBody && error.status === 413;
    return response(
      {
        ok: false,
        code: oversized ? "too-large" : "invalid",
        message: oversized
          ? "The inquiry is too large. Shorten the description and try again."
          : "The inquiry could not be read.",
      },
      oversized ? 413 : 400,
    );
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success)
    return response(
      {
        ok: false,
        code: "invalid",
        message: "Check the highlighted fields.",
        fields: fieldErrors(parsed.error),
      },
      400,
    );
  if (parsed.data.companyUrl?.trim() || !validAttempt(parsed.data.submittedAt))
    return response(
      { ok: false, code: "invalid", message: "Reload the form and try again." },
      400,
    );

  const config = getDeliveryConfiguration();
  if (!config) return unavailable();
  const limiter = createRateLimiter(config.rate);
  try {
    const retryAfter = await limiter.inquiry(trustedIdentity(request));
    if (retryAfter)
      return response(
        {
          ok: false,
          code: "limited",
          message: "Too many attempts. Wait before submitting again.",
          retryAfter,
        },
        429,
      );
  } catch {
    return unavailable();
  }

  try {
    const reference = await sendInquiry(
      parsed.data,
      config.email,
      async (address) => (await limiter.confirmation(address)) === 0,
    );
    return reference
      ? response({ ok: true, reference }, 200)
      : response(
          {
            ok: false,
            code: "unavailable",
            message:
              "Delivery could not be confirmed. Keep this form open and retry the same inquiry.",
          },
          503,
        );
  } catch {
    return response(
      {
        ok: false,
        code: "error",
        message: "The inquiry could not be processed. Please try again.",
      },
      500,
    );
  }
}
