"use client";

import { useState } from "react";
import Image from "next/image";
import type { FreelanceService } from "@/types/service";

export function ServicePreview({
  service,
  priority = false,
  className = "",
}: {
  service: Pick<FreelanceService, "previewImage" | "imageAlt" | "shortTitle">;
  priority?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={`service-preview ${failed ? "has-fallback" : ""} ${className}`}
    >
      {failed ? (
        <div
          className="service-preview-fallback"
          role="img"
          aria-label={`Abstract concept preview for ${service.shortTitle}`}
        >
          <span className="service-fallback-mark" aria-hidden="true">
            RP
          </span>
          <span className="service-fallback-title">{service.shortTitle}</span>
          <span className="service-fallback-rule" aria-hidden="true" />
        </div>
      ) : (
        <Image
          src={service.previewImage}
          alt={service.imageAlt}
          fill
          loading={priority ? "eager" : undefined}
          sizes="(max-width: 767px) 100vw, (max-width: 1199px) 42vw, 520px"
          className="service-preview-image"
          onError={() => setFailed(true)}
        />
      )}
      <span className="service-preview-caption" aria-hidden="true">
        Concept · {service.shortTitle}
      </span>
    </div>
  );
}
