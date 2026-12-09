"use client";

import { useRef, type ReactNode } from "react";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { ScrollTrigger, useGSAP } from "@/lib/animations/gsap";

export type StickyStorytellingProps = {
  aside: ReactNode;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
};

/**
 * Editorial two-column sticky storytelling layout using native CSS sticky on desktop
 * and ScrollTrigger progress tracking (--story-progress) without wheel hijacking.
 */
export function StickyStorytelling({
  aside,
  children,
  className,
  disabled = false,
}: StickyStorytellingProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const quality = useMotionQuality();

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || disabled || quality === "minimal" || quality === "reduced")
        return;

      const trigger = ScrollTrigger.create({
        trigger: root,
        start: "top 72%",
        end: "bottom 58%",
        onUpdate: (self) => {
          root.style.setProperty("--story-progress", self.progress.toFixed(4));
        },
      });

      return () => {
        trigger.kill();
        root.style.removeProperty("--story-progress");
      };
    },
    { scope: rootRef, dependencies: [quality, disabled], revertOnUpdate: true },
  );

  return (
    <div
      ref={rootRef}
      data-sticky-storytelling
      className={
        className ??
        "grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-12"
      }
    >
      <div className="min-w-0 lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
        {aside}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
