"use client";

import { useState } from "react";
import {
  ContactForm,
  type ContactFormProps,
} from "@/components/contact/contact-form";
import type { ContactResponse } from "@/lib/validation/contact";

const states = [
  "Accepted",
  "Recoverable error",
  "Rate limited",
  "Unavailable",
  "Empty form",
] as const;
type State = (typeof states)[number];

export function ContactPreviewControls(
  props: Omit<ContactFormProps, "submitInquiry" | "enabled">,
) {
  const [state, setState] = useState<State>("Accepted");
  async function simulate(): Promise<ContactResponse> {
    await new Promise((resolve) => setTimeout(resolve, 1300));
    if (state === "Rate limited")
      return {
        ok: false,
        code: "limited",
        message: "Simulation: too many attempts.",
        retryAfter: 20,
      };
    if (state === "Recoverable error")
      return {
        ok: false,
        code: "error",
        message: "Simulation: provider unavailable. Your entries are retained.",
      };
    return { ok: true, reference: "DEV-PREVIEW" };
  }
  return (
    <div>
      <div
        className="project-filters"
        role="group"
        aria-label="Preview response"
      >
        {states.map((item) => (
          <button
            type="button"
            key={item}
            aria-pressed={item === state}
            onClick={() => setState(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <ContactForm
        key={state}
        {...props}
        initialValues={state === "Empty form" ? undefined : props.initialValues}
        enabled={state !== "Unavailable"}
        submitInquiry={simulate}
      />
    </div>
  );
}
