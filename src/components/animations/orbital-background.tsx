"use client";

import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function OrbitalBackground() {
  const reducedMotion = useReducedMotion();
  return (
    <div
      aria-hidden="true"
      className={`orbital-background pointer-events-none ${reducedMotion ? "is-static" : ""}`}
    >
      <span className="orbital-ring orbital-ring-one" />
      <span className="orbital-ring orbital-ring-two" />
    </div>
  );
}
