import "server-only";
import {
  budgetOptions,
  optionLabel,
  packageOptions,
  serviceOptions,
  timelineOptions,
} from "@/lib/contact/options";
import type { ContactInquiry } from "@/lib/validation/contact";

const escapes: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};
export const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => escapes[character]);

export function projectInquiryEmail(
  inquiry: ContactInquiry,
  reference: string,
) {
  const details = [
    ["Reference", reference],
    ["Submitted", new Date(inquiry.submittedAt).toISOString()],
    ["Name", inquiry.name],
    ["Reply email", inquiry.email],
    ["Phone", inquiry.phone],
    ["Business", inquiry.business],
    ["Website", inquiry.website],
    ["Service", optionLabel(serviceOptions, inquiry.service)],
    ["Package", optionLabel(packageOptions, inquiry.package ?? "")],
    ["Budget", optionLabel(budgetOptions, inquiry.budget)],
    [
      "Timeline preference",
      optionLabel(timelineOptions, inquiry.timeline ?? ""),
    ],
    ["Source", inquiry.source === "home" ? "Homepage" : "Contact page"],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));
  const rows = details
    .map(
      ([label, value]) =>
        `<tr><th scope="row" style="text-align:left;padding:8px 12px;border-bottom:1px solid #ded7ca">${escapeHtml(label)}</th><td style="padding:8px 12px;border-bottom:1px solid #ded7ca">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  return {
    subject: "New Portfolio Project Inquiry",
    text:
      details.map(([label, value]) => `${label}: ${value}`).join("\n") +
      `\n\nProject description\n${inquiry.description}`,
    html: `<!doctype html><html lang="en"><body style="font:16px Arial,sans-serif;color:#191919;background:#f5f1e8;margin:0;padding:24px"><main style="max-width:680px;margin:auto;background:#fff"><header style="padding:24px;background:#080808;color:#e8d5ae"><h1 style="margin:0">New Project Inquiry</h1></header><div style="padding:20px"><table style="width:100%;border-collapse:collapse">${rows}</table><h2>Project description</h2><p>${escapeHtml(inquiry.description).replace(/\r?\n/g, "<br>")}</p></div></main></body></html>`,
  };
}
