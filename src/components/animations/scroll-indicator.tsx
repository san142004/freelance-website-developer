"use client";

import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { scrollToElement } from "@/lib/animations/scroll-coordinator";

export function ScrollIndicator() {
  const reducedMotion = useReducedMotion();

  const handleClick = () => {
    const target =
      document.getElementById("intro-marquee") ??
      document.getElementById("about");
    if (!target) return;
    const headerOffset =
      document.querySelector(".site-header")?.getBoundingClientRect().height ??
      0;
    scrollToElement(target, {
      offset: -headerOffset + 8,
      immediate: reducedMotion,
    });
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
