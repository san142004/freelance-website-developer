"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animations/gsap";
import { motionTokens } from "@/lib/animations/motion-tokens";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function ImageReveal({
  children,
  once = true,
}: {
  children: ReactNode;
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!ref.current || reducedMotion) return;
      const mask = ref.current.querySelector("[data-image-mask]");
      const media = ref.current.querySelector("[data-image-media]");
      const frame = ref.current.querySelector("[data-image-frame]");

      gsap.set(media, { scale: 1.08 });
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: "top 82%",
          once,
          toggleActions: once
            ? "play none none none"
            : "play none none reverse",
        },
      });

      timeline
        .fromTo(
          mask,
          { scaleY: 1, transformOrigin: "top" },
          {
            scaleY: 0,
            duration: motionTokens.duration.reveal,
            ease: motionTokens.ease.reveal,
          },
        )
        .to(
          media,
          {
            scale: 1,
            duration: motionTokens.duration.cinematic,
            ease: motionTokens.ease.entrance,
          },
          "-=0.55",
        )
        .from(
          frame,
          {
            opacity: 0,
            x: 18,
            y: 18,
            duration: motionTokens.duration.standard,
            ease: motionTokens.ease.entrance,
          },
          "-=0.35",
        );

      return () => {
        timeline.scrollTrigger?.kill();
        timeline.kill();
        ScrollTrigger.getAll().forEach((trigger) => {
          if (trigger.trigger === ref.current) trigger.kill();
        });
      };
    },
    { dependencies: [reducedMotion, once] },
  );

  return (
    <div ref={ref} className="relative">
      {children}
    </div>
  );
}
