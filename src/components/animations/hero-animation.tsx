"use client";

import type { ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { motionTokens } from "@/lib/animations/motion-tokens";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function HeroAnimation({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!reducedMotion) {
        const timeline = gsap.timeline({
          defaults: { ease: motionTokens.ease.entrance },
        });
        timeline
          .from("[data-hero-eyebrow]", {
            y: 16,
            opacity: 0,
            duration: motionTokens.duration.standard,
          })
          .from(
            "[data-hero-headline]",
            {
              yPercent: 45,
              opacity: 0,
              duration: motionTokens.duration.reveal,
            },
            "-=0.2",
          )
          .from(
            "[data-hero-description]",
            {
              y: 20,
              opacity: 0,
              duration: motionTokens.duration.standard,
            },
            "-=0.45",
          )
          .from(
            "[data-hero-cta]",
            {
              y: 14,
              opacity: 0,
              duration: motionTokens.duration.standard,
              stagger: motionTokens.stagger.text,
            },
            "-=0.35",
          )
          .from(
            "[data-hero-visual]",
            {
              scale: 0.94,
              opacity: 0,
              duration: motionTokens.duration.cinematic,
              ease: motionTokens.ease.cinematic,
            },
            "-=1",
          )
          .from(
            "[data-hero-scroll]",
            {
              y: 10,
              opacity: 0,
              duration: motionTokens.duration.micro,
            },
            "-=0.25",
          );

        return () => timeline.kill();
      }
    },
    { dependencies: [reducedMotion] },
  );

  return <>{children}</>;
}
