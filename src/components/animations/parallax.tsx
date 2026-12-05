"use client";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { useMotionQuality } from "@/hooks/use-motion-quality";

export function Parallax({
  children,
  axis = "y",
  distance = 18,
  className,
}: {
  children: ReactNode;
  axis?: "x" | "y";
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const quality = useMotionQuality();
  useGSAP(
    () => {
      const root = ref.current;
      const layer = root?.firstElementChild;
      if (!root || !layer || quality !== "full") return;
      const range = Math.min(32, Math.max(-32, distance));
      gsap.fromTo(
        layer,
        { [axis]: -range },
        {
          [axis]: range,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.32,
          },
        },
      );
    },
    {
      scope: ref,
      dependencies: [quality, axis, distance],
      revertOnUpdate: true,
    },
  );
  return (
    <div ref={ref} className={className}>
      <div>{children}</div>
    </div>
  );
}
