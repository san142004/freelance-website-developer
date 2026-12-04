"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { gsap } from "@/lib/animations/gsap";
import { usePointerCapability } from "@/hooks/use-pointer-capability";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { ServicePreview } from "@/components/services/service-preview";
import type { FreelanceService } from "@/types/service";

export function HoverImagePreview({
  service,
  visible,
  onMove,
}: {
  service: FreelanceService;
  visible: boolean;
  onMove: (event: PointerEvent<HTMLElement>) => void;
}) {
  const previewRef = useRef<HTMLDivElement>(null);
  const supportsPointer = usePointerCapability();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const node = previewRef.current;
    if (!node) return;
    gsap.to(node, {
      autoAlpha: visible && supportsPointer && !reducedMotion ? 1 : 0,
      duration: reducedMotion ? 0 : 0.28,
      ease: "power2.out",
      overwrite: true,
    });
    return () => gsap.killTweensOf(node);
  }, [visible, supportsPointer, reducedMotion, service.id]);

  return (
    <div
      ref={previewRef}
      className="service-hover-preview"
      aria-hidden="true"
      onPointerMove={onMove}
    >
      <ServicePreview service={service} />
    </div>
  );
}
