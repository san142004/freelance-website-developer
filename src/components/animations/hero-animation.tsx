"use client";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { motionTokens } from "@/lib/animations/motion-tokens";
import { useMotionQuality } from "@/hooks/use-motion-quality";

export function HeroAnimation({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const quality = useMotionQuality();
  useGSAP(
    (_, contextSafe) => {
      if (quality === "reduced" || quality === "minimal" || !scope.current)
        return;
      const play = contextSafe?.(() => {
        const tl = gsap.timeline({
          defaults: { ease: motionTokens.ease.entrance },
        });
        tl.from(
          "[data-hero-eyebrow]",
          { opacity: 0.5, y: 12, duration: motionTokens.duration.standard },
          0,
        )
          .from(
            "[data-hero-headline]",
            { opacity: 0.55, y: 24, duration: motionTokens.duration.reveal },
            0.04,
          )
          .from(
            "[data-hero-description], [data-hero-cta]",
            {
              opacity: 0.6,
              y: 10,
              duration: motionTokens.duration.standard,
              stagger: motionTokens.stagger.text,
            },
            0.16,
          )
          .from(
            "[data-hero-visual]",
            {
              opacity: 0.7,
              scale: 0.97,
              duration: motionTokens.duration.reveal,
            },
            0.06,
          );
      });
      if (!play) return;
      if (!document.querySelector("[data-preloader]")) {
        play();
        return;
      }
      document.addEventListener("portfolio-intro-ready", play, { once: true });
      return () => document.removeEventListener("portfolio-intro-ready", play);
    },
    { scope, dependencies: [quality], revertOnUpdate: true },
  );
  return <div ref={scope}>{children}</div>;
}
