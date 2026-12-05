"use client";

import { useEffect, useRef } from "react";

export function FlowingLines() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => element.classList.toggle("is-visible", entry.isIntersecting),
      { rootMargin: "80px" },
    );
    observer.observe(element);
    let frame = 0;
    const replay = () => {
      if (!element.classList.contains("is-visible")) return;
      element.classList.remove("is-visible");
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => element.classList.add("is-visible"));
    };
    document.addEventListener("replay-service-motion", replay);
    return () => {
      document.removeEventListener("replay-service-motion", replay);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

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
