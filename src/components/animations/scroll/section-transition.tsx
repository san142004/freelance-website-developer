"use client";

import { useRef } from "react";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { getScrubSmoothing } from "@/lib/animations/scroll-config";

export function SectionTransition({
  variant = "rule",
}: {
  variant?: "rule" | "sheen";
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const quality = useMotionQuality();

  useGSAP(
    () => {
      const root = rootRef.current;
      const bar = root?.querySelector("span");
      const smooth = getScrubSmoothing(quality);
      if (
        !root ||
        !bar ||
        smooth === false ||
        quality === "minimal" ||
        quality === "reduced"
      )
        return;

      const tween = gsap.fromTo(
        bar,
        { scaleX: 0.16, opacity: 0.28 },
        {
          scaleX: 1,
          opacity: 0.72,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 92%",
            end: "top 46%",
            scrub: smooth,
            invalidateOnRefresh: true,
          },
        },
      );
      return () => tween.scrollTrigger?.kill();
    },
    { scope: rootRef, dependencies: [quality], revertOnUpdate: true },
  );

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={`section-transition section-transition--${variant}`}
    >
      <span />
    </div>
  );
}
