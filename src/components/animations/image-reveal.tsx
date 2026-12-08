"use client";
import type { ReactNode } from "react";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { motionTokens } from "@/lib/animations/motion-tokens";
import { useMotionQuality } from "@/hooks/use-motion-quality";

export function ImageReveal({
  children,
  once = true,
  direction = "vertical",
}: {
  children: ReactNode;
  once?: boolean;
  direction?: "vertical" | "horizontal";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const quality = useMotionQuality();
  useGSAP(
    () => {
      const root = ref.current;
      if (!root || quality === "minimal" || quality === "reduced") return;
      const mask = root.querySelector("[data-image-mask]");
      const media = root.querySelector("[data-image-media]");
      const frame = root.querySelector("[data-image-frame]");
      if (!mask || !media) return;
      const axis = direction === "horizontal" ? "scaleX" : "scaleY";
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 88%",
          once,
          toggleActions: once
            ? "play none none none"
            : "play none none reverse",
        },
      });
      timeline.fromTo(
        mask,
        {
          [axis]: 1,
          opacity: 0.32,
          transformOrigin: direction === "horizontal" ? "right" : "top",
        },
        {
          [axis]: 0,
          opacity: 0,
          duration: motionTokens.duration.reveal,
          ease: motionTokens.ease.reveal,
          immediateRender: false,
        },
        0,
      );
      timeline.from(
        media,
        {
          scale: 1.045,
          duration: motionTokens.duration.reveal,
          ease: motionTokens.ease.entrance,
          immediateRender: false,
        },
        0,
      );
      if (frame)
        timeline.from(
          frame,
          {
            opacity: 0,
            y: 6,
            duration: motionTokens.duration.standard,
            immediateRender: false,
          },
          0.18,
        );
    },
    {
      scope: ref,
      dependencies: [quality, once, direction],
      revertOnUpdate: true,
    },
  );
  return (
    <div ref={ref} className="relative">
      {children}
    </div>
  );
}
