"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/animations/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!ref.current) return;
    gsap.set(ref.current, { scaleX: 0, transformOrigin: "left" });

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        gsap.set(ref.current, {
          scaleX: Math.max(0, Math.min(1, self.progress)),
          overwrite: true,
        });
      },
    });

    if (reducedMotion) gsap.set(ref.current, { opacity: 0.75 });

    return () => trigger.kill();
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[2px] origin-left bg-accent"
    />
  );
}
