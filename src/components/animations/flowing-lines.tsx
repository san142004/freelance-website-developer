"use client";

import { useEffect, useRef } from "react";
import { useAnimationVisibility } from "@/hooks/use-animation-visibility";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function FlowingLines() {
  const ref = useRef<SVGSVGElement>(null);
  const visible = useAnimationVisibility(ref, "80px");
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    element.classList.toggle("is-visible", visible && !reducedMotion);
  }, [visible, reducedMotion]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    const replay = () => {
      if (!visible || reducedMotion) return;
      element.classList.remove("is-visible");
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => element.classList.add("is-visible"));
    };
    document.addEventListener("replay-service-motion", replay);
    return () => {
      document.removeEventListener("replay-service-motion", replay);
      cancelAnimationFrame(frame);
    };
  }, [visible, reducedMotion]);

  return (
    <svg
      ref={ref}
      className="flowing-lines"
      viewBox="0 0 1440 640"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M-80 440C180 80 390 590 660 310S1080 80 1520 300" />
      <path d="M-80 500C180 140 390 650 660 370S1080 140 1520 360" />
      <path d="M-80 560C180 200 390 710 660 430S1080 200 1520 420" />
    </svg>
  );
}
