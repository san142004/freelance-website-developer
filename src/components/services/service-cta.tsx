import { TransitionLink as Link } from "@/components/animations/transition-link";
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
    <div className="flex flex-wrap gap-x-5 gap-y-2">
      <Link
        href={getServiceHref(service)}
        className={`service-link${compact ? " service-link-compact" : ""}`}
        aria-label={`${service.ctaLabel}: ${service.title}`}
      >
        <span>{service.ctaLabel}</span>
        <ArrowRight aria-hidden="true" size={16} />
      </Link>
      <Link
        className="service-link service-link-compact"
        href={`/contact?service=${encodeURIComponent(service.slug)}`}
      >
        Inquire about {service.shortTitle}
      </Link>
    </div>
  );
}

export function ServiceInquiry() {
  return (
    <div id="service-inquiry" className="service-inquiry-note">
      <p className="eyebrow">Project inquiries</p>
      <h2 className="h3 mt-3">Share Your Project Brief</h2>
      <Link href="/contact" className="project-action mt-4">
        Open the Inquiry Form <ArrowRight aria-hidden="true" size={16} />
      </Link>
    </div>
  );
}
