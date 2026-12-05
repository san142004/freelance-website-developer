"use client";

import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function ScrollIndicator() {
  const reducedMotion = useReducedMotion();

  const handleClick = () => {
    const target =
      document.getElementById("intro-marquee") ??
      document.getElementById("about");
    target?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="scroll-indicator group inline-flex items-center gap-3 text-caption font-semibold tracking-[0.16em] text-secondary uppercase"
      aria-label="Scroll to introduction marquee"
    >
      <span
        aria-hidden="true"
        className={`scroll-indicator-line ${reducedMotion ? "" : "is-animated"}`}
      />
      <span>Scroll to explore</span>
    </button>
  );
}
