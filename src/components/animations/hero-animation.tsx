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
      if (quality === "reduced" || !scope.current) return;
      const play = contextSafe?.(() => {
        const compact = quality !== "full";
        const header = document.querySelector(".site-header");
        const heading = scope.current?.querySelector("[data-hero-headline]");
        if (!heading) return;
        const tl = gsap.timeline({
          defaults: { ease: motionTokens.ease.entrance },
        });
        if (header)
          tl.from(
            header,
            { y: compact ? 0 : -9, opacity: 0.72, duration: 0.38 },
            0,
          );
        tl.from(
          "[data-hero-eyebrow]",
          { opacity: 0.5, y: 12, duration: motionTokens.duration.standard },
          0,
        )
          .from(
            compact ? heading : heading?.children,
            {
              opacity: 0.55,
              y: compact ? 6 : 13,
              duration: compact ? 0.35 : 0.58,
              stagger: 0.07,
            },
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
            0.23,
          )
          .from(
            "[data-hero-scroll]",
            { opacity: 0.55, y: 5, duration: 0.3 },
            0.43,
          );
      });
      if (!play) return;
      if (
        !document.querySelector("[data-preloader]:not([data-intro-complete])")
      ) {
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
