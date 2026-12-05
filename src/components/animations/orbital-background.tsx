"use client";

import { useRef } from "react";
import { useAnimationVisibility } from "@/hooks/use-animation-visibility";
import { useMotionQuality } from "@/hooks/use-motion-quality";

export function OrbitalBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useAnimationVisibility(ref);
  const staticMotion = useMotionQuality() !== "full";
  return (
    <div
      ref={ref}
      data-orbital-paused={!visible || undefined}
      aria-hidden="true"
      className={`orbital-background pointer-events-none ${staticMotion ? "is-static" : ""}`}
    >
      <span className="orbital-ring orbital-ring-one" />
      <span className="orbital-ring orbital-ring-two" />
    </div>
  );
}
