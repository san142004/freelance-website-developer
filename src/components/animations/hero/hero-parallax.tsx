"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { useMotionQuality } from "@/hooks/use-motion-quality";

export function HeroParallax({
  children,
  distance = 18,
  className,
}: {
  children: ReactNode;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const quality = useMotionQuality();

  useGSAP(
    () => {
      const layer = ref.current;
      const section = layer?.closest("section");
      if (!layer || !section || quality !== "full") return;

      const clamped = Math.max(0, Math.min(24, distance));
      gsap.to(layer, {
        y: -clamped,
        ease: "none",
        clearProps: "transform",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: ref, dependencies: [quality, distance], revertOnUpdate: true },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
