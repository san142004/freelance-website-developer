"use client";

import { useRef, type ReactNode } from "react";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import {
  getScrubSmoothing,
  scrollConfig,
} from "@/lib/animations/scroll-config";

export function ImageParallax({
  children,
  distance = 12,
  className,
  disabled = false,
}: {
  children: ReactNode;
  distance?: number;
  className?: string;
  disabled?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const quality = useMotionQuality();

  useGSAP(
    () => {
      const root = rootRef.current;
      const inner = innerRef.current;
      const smooth = getScrubSmoothing(quality);
      if (!root || !inner || disabled || quality !== "full" || smooth === false)
        return;

      const range = Math.min(18, Math.max(4, Math.abs(distance)));

      try {
        gsap.fromTo(
          inner,
          { y: -range, scale: 1.06 },
          {
            y: range,
            scale: 1.06,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: scrollConfig.scrub.start,
              end: scrollConfig.scrub.end,
              scrub: smooth,
              invalidateOnRefresh: true,
            },
          },
        );
      } catch {
        gsap.set(inner, { clearProps: "transform" });
      }
    },
    {
      scope: rootRef,
      dependencies: [quality, distance, disabled],
      revertOnUpdate: true,
    },
  );

  return (
    <div
      ref={rootRef}
      data-image-parallax
      className={className ?? "overflow-hidden"}
    >
      <div ref={innerRef}>{children}</div>
    </div>
  );
}
