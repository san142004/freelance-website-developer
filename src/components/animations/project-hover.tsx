"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { useMotionQuality } from "@/hooks/use-motion-quality";

export function ProjectHover({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const quality = useMotionQuality();
  useGSAP(
    () => {
      if (!ref.current || quality !== "full") return;
      gsap.from(
        [
          ".project-number",
          ".project-card-media",
          "[data-project-title]",
          ".project-card-info .text-secondary",
          ".project-tags",
          ".project-action",
        ],
        {
          y: 8,
          opacity: 0.68,
          duration: 0.38,
          stagger: 0.045,
          immediateRender: false,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: ref.current, start: "top 89%", once: true },
        },
      );
    },
    { scope: ref, dependencies: [quality], revertOnUpdate: true },
  );
  return (
    <div className="project-hover" ref={ref}>
      {children}
    </div>
  );
}
