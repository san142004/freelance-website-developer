"use client";

import { useRef, type ReactNode } from "react";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import {
  getScrubSmoothing,
  scrollConfig,
} from "@/lib/animations/scroll-config";

export type ScrollScrubProps = {
  children: ReactNode;
  className?: string;
  fromVars?: gsap.TweenVars;
  toVars?: gsap.TweenVars;
  start?: string;
  end?: string;
  scrub?: number | boolean;
  disabled?: boolean;
};

export function ScrollScrub({
  children,
  className,
  fromVars = { y: 18, opacity: 0.72 },
  toVars = { y: -18, opacity: 1 },
  start = scrollConfig.scrub.start,
  end = scrollConfig.scrub.end,
  scrub,
  disabled = false,
}: ScrollScrubProps) {
  const ref = useRef<HTMLDivElement>(null);
  const quality = useMotionQuality();
  const smooth = scrub ?? getScrubSmoothing(quality);

  useGSAP(
    () => {
      const target = ref.current;
      if (
        !target ||
        disabled ||
        smooth === false ||
        quality === "minimal" ||
        quality === "reduced"
      )
        return;

      try {
        gsap.fromTo(target, fromVars, {
          ...toVars,
          ease: "none",
          scrollTrigger: {
            trigger: target,
            start,
            end,
            scrub: smooth,
            invalidateOnRefresh: true,
          },
        });
      } catch (error) {
        gsap.set(target, { clearProps: "transform,opacity" });
        if (process.env.NODE_ENV !== "production")
          console.error("ScrollScrub failed; keeping static.", error);
      }
    },
    {
      scope: ref,
      dependencies: [quality, smooth, disabled, start, end],
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={ref} className={className} data-scroll-scrub>
      {children}
    </div>
  );
}
