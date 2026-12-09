"use client";

import { useRef, useState, type PointerEvent } from "react";
import { ChevronDown } from "lucide-react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useCardReveal } from "@/hooks/use-card-reveal";
import { usePointerCapability } from "@/hooks/use-pointer-capability";
import { scheduleScrollTriggerRefresh } from "@/lib/animations/scroll-config";
import { HoverImagePreview } from "@/components/animations/hover-image-preview";
import { ServiceCta } from "@/components/services/service-cta";
import { ServiceDeliverables } from "@/components/services/service-deliverables";
import { ServiceIcon } from "@/components/services/service-icon";
import { ServicePreview } from "@/components/services/service-preview";
import type { FreelanceService } from "@/types/service";

export function ServiceAccordion({
  services,
  compact = false,
  eagerFirst = false,
}: {
  services: FreelanceService[];
  compact?: boolean;
  eagerFirst?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const boundsRef = useRef<DOMRect | null>(null);
  const xTo = useRef<((value: number) => void) | null>(null);
  const yTo = useRef<((value: number) => void) | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(
    services[0]?.id ?? null,
  );
  const [previewId, setPreviewId] = useState<string | null>(
    services[0]?.id ?? null,
  );
  const [previewVisible, setPreviewVisible] = useState(false);
  const reducedMotion = useReducedMotion();
  const supportsPointer = usePointerCapability();
  useCardReveal(rootRef);

  useGSAP(
    () => {
      const preview = previewRef.current;
      if (!preview || !supportsPointer || reducedMotion) return;
      xTo.current = gsap.quickTo(preview, "x", {
        duration: 0.45,
        ease: "power3.out",
      });
      yTo.current = gsap.quickTo(preview, "y", {
        duration: 0.45,
        ease: "power3.out",
      });
      return () => {
        gsap.killTweensOf(preview);
        xTo.current = null;
        yTo.current = null;
      };
    },
    { scope: rootRef, dependencies: [supportsPointer, reducedMotion] },
  );

  const movePreview = (event: PointerEvent<HTMLElement>) => {
    if (!supportsPointer || reducedMotion || !rootRef.current) return;
    const bounds = (boundsRef.current ??=
      rootRef.current.getBoundingClientRect());
    const x = Math.min(
      Math.max(bounds.width * 0.68, event.clientX - bounds.left + 24),
      Math.max(8, bounds.width - 300),
    );
    const y = Math.min(
      Math.max(event.clientY - bounds.top + 16, 8),
      Math.max(8, bounds.height - 220),
    );
    xTo.current?.(x);
    yTo.current?.(y);
  };

  const toggle = (service: FreelanceService) => {
    setPreviewId(service.id);
    setExpandedId((current) => (current === service.id ? null : service.id));
    window.setTimeout(() => scheduleScrollTriggerRefresh(), 320);
  };

  const previewService =
    services.find((service) => service.id === previewId) ?? services[0];

  return (
    <div
      ref={rootRef}
      className={`service-accordion${compact ? " is-compact" : ""}`}
    >
      {previewService ? (
        <div
          ref={previewRef}
          className="service-hover-positioner"
          aria-hidden="true"
        >
          <HoverImagePreview
            service={previewService}
            visible={previewVisible}
            onMove={movePreview}
          />
        </div>
      ) : null}
      <ol className="service-accordion-list">
        {services.map((service, index) => {
          const expanded = expandedId === service.id;
          const panelId = `service-panel-${service.id}`;
          const triggerId = `service-trigger-${service.id}`;
          return (
            <li
              data-card="service"
              className={`premium-card service-accordion-item${expanded ? " is-expanded" : ""}`}
              key={service.id}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") {
                  boundsRef.current =
                    rootRef.current?.getBoundingClientRect() ?? null;
                  setPreviewId(service.id);
                  setPreviewVisible(true);
                  movePreview(event);
                }
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse") {
                  boundsRef.current = null;
                  setPreviewVisible(false);
                }
              }}
              onPointerMove={movePreview}
              onFocus={() => setPreviewId(service.id)}
            >
              <h3 className="m-0 text-base font-normal">
                <button
                  id={triggerId}
                  className="service-accordion-trigger"
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => toggle(service)}
                  onFocus={() => setPreviewVisible(false)}
                >
                  <span className="service-number">{service.number}</span>
                  <span className="service-row-icon">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <span className="service-trigger-copy">
                    <span className="service-trigger-title">
                      {service.title}
                    </span>
                    {compact ? (
                      <span className="service-trigger-summary">
                        {service.shortDescription}
                      </span>
                    ) : null}
                  </span>
                  <ChevronDown
                    className="service-chevron"
                    aria-hidden="true"
                    size={20}
                  />
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className={`service-accordion-panel${expanded ? " is-open" : ""}`}
                aria-hidden={!expanded}
                inert={!expanded}
              >
                <div className="service-panel-content">
                  <p className="service-detail-copy">{service.description}</p>
                  {!compact ? (
                    <div className="service-audience">
                      <h4 className="eyebrow">A good fit for</h4>
                      <p>{service.suitableFor.join(" · ")}</p>
                    </div>
                  ) : null}
                  <h4 className="eyebrow service-detail-label">
                    Potential deliverables
                  </h4>
                  <ServiceDeliverables
                    items={
                      compact
                        ? service.deliverables.slice(0, 4)
                        : service.deliverables
                    }
                  />
                  <div
                    className="service-tech-list"
                    aria-label="Relevant technologies"
                  >
                    {service.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                  {service.scopeNote ? (
                    <p className="service-scope-note">{service.scopeNote}</p>
                  ) : null}
                  <div className="service-panel-actions">
                    <ServiceCta service={service} compact />
                  </div>
                  <div className="service-inline-preview">
                    <ServicePreview
                      service={service}
                      priority={eagerFirst && index === 0}
                    />
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      {previewService ? (
        <div className="service-hover-label" aria-hidden="true">
          Preview: {previewService.shortTitle}
        </div>
      ) : null}
    </div>
  );
}
