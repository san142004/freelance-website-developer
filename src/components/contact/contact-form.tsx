"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { SuccessAnimation } from "@/components/animations/success-animation";
import {
  createContactSchema,
  fieldErrors,
  type ContactFieldErrors,
  type ContactInquiry,
  type ContactResponse,
} from "@/lib/validation/contact";
import type {
  InquiryOption,
  InquirySelection,
  InquirySource,
} from "@/lib/contact/options";
import { ServiceSelector } from "./service-selector";
import { BudgetSelector } from "./budget-selector";
import { TimelineSelector } from "./timeline-selector";

export type ContactFormProps = {
  enabled: boolean;
  source: InquirySource;
  selection?: InquirySelection;
  services: readonly InquiryOption[];
  packages: readonly InquiryOption[];
  budgets: readonly InquiryOption[];
  timelines: readonly InquiryOption[];
  initialValues?: Partial<ContactInquiry>;
  submitInquiry?: (inquiry: ContactInquiry) => Promise<ContactResponse>;
};

async function requestInquiry(
  inquiry: ContactInquiry,
): Promise<ContactResponse> {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(inquiry),
    signal: AbortSignal.timeout(25_000),
  });
  const result: ContactResponse = await response.json();
  if (result.ok !== response.ok) throw new Error("Unexpected response");
  return result;
}

export function ContactForm({
  enabled,
  source,
  selection = {},
  services,
  packages,
  budgets,
  timelines,
  initialValues = {},
  submitInquiry = requestInquiry,
}: ContactFormProps) {
  const id = useId();
  const summary = useRef<HTMLDivElement>(null);
  const lock = useRef(false);
  const attempt = useRef<{
    snapshot: string;
    submissionId: string;
    submittedAt: string;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [fields, setFields] = useState<ContactFieldErrors>({});
  const [result, setResult] = useState<ContactResponse | null>(null);
  const [retryAfter, setRetryAfter] = useState(0);

  useEffect(() => {
    if (!retryAfter) return;
    const timer = window.setTimeout(() => setRetryAfter(0), retryAfter * 1000);
    return () => window.clearTimeout(timer);
  }, [retryAfter]);
  useEffect(() => {
    if (result) summary.current?.focus();
  }, [result]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!enabled || lock.current || retryAfter) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const raw = Object.fromEntries(data);
    const snapshot = JSON.stringify(raw);
    const previous = attempt.current;
    const current =
      previous &&
      previous.snapshot === snapshot &&
      Date.now() - Date.parse(previous.submittedAt) < 23 * 3600 * 1000
        ? previous
        : {
            snapshot,
            submissionId: crypto.randomUUID(),
            submittedAt: new Date().toISOString(),
          };
    const parsed = createContactSchema(
      services,
      packages,
      budgets,
      timelines,
    ).safeParse({
      ...raw,
      privacy: data.get("privacy") === "on",
      source,
      submissionId: current.submissionId,
      submittedAt: current.submittedAt,
    });
    if (!parsed.success) {
      setFields(fieldErrors(parsed.error));
      setResult({
        ok: false,
        code: "invalid",
        message: "Check the highlighted fields.",
      });
      return;
    }

    attempt.current = current;
    lock.current = true;
    setSubmitting(true);
    setFields({});
    setResult(null);
    try {
      const next = await submitInquiry(parsed.data);
      if (next.ok) {
        form.reset();
        attempt.current = null;
      } else {
        setFields(next.fields ?? {});
        if (next.code === "limited" && next.retryAfter)
          setRetryAfter(Math.max(1, Math.min(86400, next.retryAfter)));
      }
      setResult(next);
    } catch {
      setResult({
        ok: false,
        code: "error",
        message:
          "Delivery could not be confirmed. Keep this form open and retry the same inquiry.",
      });
    } finally {
      lock.current = false;
      setSubmitting(false);
    }
  }

  return (
    <div className="contact-form-shell">
      {!enabled && (
        <p className="contact-notice" role="status">
          Online inquiries are currently unavailable.
        </p>
      )}
      <form
        method="post"
        action="/api/contact"
        noValidate
        onSubmit={submit}
        aria-label="Project inquiry"
        aria-busy={submitting}
      >
        <fieldset disabled={!enabled || submitting}>
          <legend className="sr-only">Project inquiry details</legend>
          <p className="contact-form-caption">Fields marked * are required.</p>
          <div className="contact-form-grid">
            <Input
              name="name"
              label="Full name"
              autoComplete="name"
              required
              maxLength={100}
              defaultValue={initialValues.name}
              error={fields.name}
            />
            <Input
              name="email"
              label="Email address"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              defaultValue={initialValues.email}
              error={fields.email}
            />
            <ServiceSelector
              options={services}
              initial={selection.service ?? initialValues.service}
              error={fields.service}
            />
            <BudgetSelector
              options={budgets}
              initial={
                selection.type === "custom"
                  ? "custom-quote"
                  : initialValues.budget
              }
              error={fields.budget}
            />
            <Input
              name="phone"
              label="Phone or WhatsApp (optional)"
              type="tel"
              autoComplete="tel"
              maxLength={32}
              defaultValue={initialValues.phone}
              error={fields.phone}
            />
            <Input
              name="business"
              label="Business or brand (optional)"
              autoComplete="organization"
              maxLength={150}
              defaultValue={initialValues.business}
              error={fields.business}
            />
            <Input
              name="website"
              label="Existing website (optional)"
              type="url"
              autoComplete="url"
              placeholder="https://"
              maxLength={500}
              defaultValue={initialValues.website}
              error={fields.website}
            />
            <TimelineSelector options={timelines} error={fields.timeline} />
            <Select
              name="package"
              label="Pricing package (optional)"
              defaultValue={selection.package ?? initialValues.package ?? ""}
              error={fields.package}
            >
              <option value="">No package selected</option>
              {packages.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </Select>
          </div>
          <Textarea
            className="contact-description"
            name="description"
            label="Project description"
            required
            minLength={20}
            maxLength={3000}
            defaultValue={initialValues.description}
            error={fields.description}
            helpText="Share the goals, key features and any constraints."
          />
          <div className="contact-honeypot" aria-hidden="true" inert>
            <label htmlFor={`${id}-company-url`}>Leave blank</label>
            <input
              id={`${id}-company-url`}
              name="companyUrl"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          <p id={`${id}-notice`} className="contact-form-caption">
            Your information is used to review and respond to your inquiry. See
            the <Link href="/privacy-policy">Privacy Policy</Link>.
          </p>
          <label className="contact-privacy">
            <input
              name="privacy"
              type="checkbox"
              required
              defaultChecked={initialValues.privacy}
              aria-invalid={fields.privacy ? true : undefined}
              aria-describedby={`${id}-notice${fields.privacy ? ` ${id}-privacy-error` : ""}`}
            />{" "}
            I acknowledge the privacy notice.
          </label>
          {fields.privacy && (
            <p className="text-error text-sm" id={`${id}-privacy-error`}>
              {fields.privacy}
            </p>
          )}
          <Button type="submit" disabled={!!retryAfter}>
            {submitting
              ? "Sending inquiry…"
              : retryAfter
                ? "Please wait before retrying"
                : "Send Project Inquiry"}
            {submitting ? (
              <LoaderCircle
                className="contact-spinner"
                size={17}
                aria-hidden="true"
              />
            ) : (
              <ArrowUpRight size={17} aria-hidden="true" />
            )}
          </Button>
        </fieldset>
      </form>
      <noscript>
        <p className="contact-notice">
          Enable JavaScript to submit an inquiry using this form.
        </p>
      </noscript>
      {result && (
        <div
          ref={summary}
          className="contact-result"
          tabIndex={-1}
          role={result.ok ? "status" : "alert"}
        >
          {result.ok ? (
            <>
              <SuccessAnimation />
              <div>
                <strong>Inquiry accepted for delivery</strong>
                <p>Reference {result.reference}</p>
              </div>
            </>
          ) : (
            <p>
              {result.message}
              {result.retryAfter
                ? ` Try again in about ${Math.ceil(result.retryAfter / 60)} minute(s).`
                : ""}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
