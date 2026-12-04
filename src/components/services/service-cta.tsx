import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getServiceHref } from "@/data/services";
import type { FreelanceService } from "@/types/service";

export function ServiceCta({
  service,
  compact = false,
}: {
  service: FreelanceService;
  compact?: boolean;
}) {
  return (
    <Link
      href={getServiceHref(service)}
      className={`service-link${compact ? " service-link-compact" : ""}`}
      aria-label={`${service.ctaLabel}: ${service.title}`}
    >
      <span>{service.ctaLabel}</span>
      <ArrowRight aria-hidden="true" size={16} />
    </Link>
  );
}

export function InquiryUnavailable() {
  return (
    <div id="service-inquiry" className="service-inquiry-note">
      <p className="eyebrow">Project inquiries</p>
      <h2 className="h3 mt-3">Let’s make room for your project.</h2>
      <p className="mt-3 max-w-xl text-body text-secondary">
        The inquiry form and contact details will be added in the contact phase.
        For now, explore a service to see its scope and possible deliverables.
      </p>
      <span
        className="mt-5 inline-flex min-h-11 items-center border border-border-subtle px-4 text-sm text-secondary"
        aria-disabled="true"
      >
        Project inquiry form coming later
      </span>
    </div>
  );
}
