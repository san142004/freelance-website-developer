"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { motionTokens } from "@/lib/animations/motion-tokens";
import { portfolioData } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function Preloader({ onComplete }: { onComplete?: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const finishedRef = useRef(false);
  const [visible, setVisible] = useState(true);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!visible || !rootRef.current) return;
      const root = rootRef.current;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      const finish = () => {
        if (finishedRef.current) return;
        finishedRef.current = true;
        gsap.set(root, { pointerEvents: "none" });
        setVisible(false);
        document.body.style.overflow = previousOverflow;
        try {
          sessionStorage.setItem("royal-preloader-seen", "true");
        } catch {}
        document.dispatchEvent(new Event("portfolio-intro-ready"));
        onComplete?.();
      };

      let alreadySeen = false;
      try {
        alreadySeen = sessionStorage.getItem("royal-preloader-seen") === "true";
      } catch {}

      if (
        alreadySeen ||
        reducedMotion ||
        window.matchMedia(
          "(prefers-reduced-motion: reduce), (max-width: 767px)",
        ).matches
      ) {
        finish();
        return;
      }

      const monogram = root.querySelector("[data-preloader-monogram]");
      const line = root.querySelector("[data-preloader-line]");
      const label = root.querySelector("[data-preloader-label]");
      const timeline = gsap.timeline({
        onComplete: () => {
          gsap.set(root, { y: "-100%" });
          finish();
        },
      });

      timeline
        .fromTo(
          monogram,
          { opacity: 0, scale: 0.92 },
          {
            opacity: 1,
            scale: 1,
            duration: motionTokens.duration.reveal,
            ease: motionTokens.ease.entrance,
          },
        )
        .fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: motionTokens.duration.standard,
            ease: motionTokens.ease.reveal,
          },
          "-=0.45",
        )
        .fromTo(
          label,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: motionTokens.duration.standard,
            ease: motionTokens.ease.entrance,
          },
          "-=0.25",
        )
        .to(
          [monogram, line, label],
          {
            y: -20,
            opacity: 0,
            duration: motionTokens.duration.fast,
            ease: motionTokens.ease.interface,
          },
          "+=0.45",
        )
        .to(root, {
          yPercent: -100,
          duration: motionTokens.duration.menu,
          ease: motionTokens.ease.cinematic,
        });

      const failSafe = window.setTimeout(() => {
        timeline.kill();
        finish();
      }, 5000);

      return () => {
        window.clearTimeout(failSafe);
        timeline.kill();
        document.body.style.overflow = previousOverflow;
      };
    },
    {
      dependencies: [visible, reducedMotion, onComplete],
      revertOnUpdate: true,
    },
  );

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] grid place-items-center bg-background"
      role="presentation"
      aria-hidden="true"
      data-preloader
    >
      <div className="grid place-items-center text-center">
        <div
          data-preloader-monogram
          className="grid size-20 place-items-center rounded-full border border-border-accent text-2xl font-semibold text-accent-light"
        >
          {portfolioData.profile.initials}
        </div>
        <div
          data-preloader-line
          className="mt-5 h-px w-24 origin-left bg-accent"
        />
        <p
          data-preloader-label
          className="mt-4 text-xs font-semibold tracking-[0.18em] text-accent-light uppercase"
        >
          {portfolioData.profile.brand}
        </p>
      </div>
    </div>
  );
}
