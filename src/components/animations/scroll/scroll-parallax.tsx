"use client";

import { useRef, type ReactNode } from "react";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import {
  getScrubSmoothing,
  scrollConfig,
} from "@/lib/animations/scroll-config";

export type ScrollParallaxProps = {
  children: ReactNode;
  axis?: "x" | "y";
  distance?: number;
  className?: string;
  disabled?: boolean;
};

export function ScrollParallax({
  children,
  axis = "y",
  distance = 18,
  className,
  disabled = false,
}: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const quality = useMotionQuality();

  useGSAP(
    () => {
      const root = ref.current;
      const layer = root?.firstElementChild;
      if (
        !root ||
        !layer ||
        disabled ||
        (quality !== "full" && quality !== "balanced")
      )
        return;

      const factor = quality === "full" ? 1 : 0.5;
      const clamped = Math.min(32, Math.max(-32, distance)) * factor;
      const smooth = getScrubSmoothing(quality) || 0.4;

      try {
        gsap.fromTo(
          layer,
          { [axis]: -clamped },
          {
            [axis]: clamped,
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
      } catch (error) {
        gsap.set(layer, { clearProps: "transform" });
        if (process.env.NODE_ENV !== "production")
          console.error("ScrollParallax failed; keeping static.", error);
      }
    },
    {
      scope: ref,
      dependencies: [quality, axis, distance, disabled],
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={ref} className={className} data-scroll-parallax>
      <div>{children}</div>
    </div>
  );
}
