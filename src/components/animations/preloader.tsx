"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { motionTokens } from "@/lib/animations/motion-tokens";
import { portfolioData } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { acquireScrollLock } from "@/lib/animations/scroll-lock";

export function Preloader({ onComplete }: { onComplete?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const finished = useRef(false);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || finished.current) return;
      let releaseScrollLock: (() => void) | undefined;
      const finish = () => {
        if (finished.current) return;
        finished.current = true;
        root.dataset.introComplete = "true";
        try {
          sessionStorage.setItem("royal-preloader-seen", "true");
        } catch (error) {
          if (process.env.NODE_ENV !== "production")
            console.warn("Preloader session state could not be saved.", error);
        }
        releaseScrollLock?.();
        releaseScrollLock = undefined;
        setVisible(false);
        document.dispatchEvent(new Event("portfolio-intro-ready"));
        onComplete?.();
      };
      let skip = false;
      try {
        skip =
          !!onComplete &&
          sessionStorage.getItem("royal-preloader-seen") === "true";
      } catch (error) {
        if (process.env.NODE_ENV !== "production")
          console.warn("Preloader session state could not be read.", error);
      }
      if (
        skip ||
        reducedMotion ||
        getComputedStyle(root).visibility === "hidden"
      ) {
        finish();
        return;
      }

      const compact = window.matchMedia("(max-width: 767px)").matches;
      const timing = compact ? 0.53 : 1;
      releaseScrollLock = acquireScrollLock();
      let timeline: gsap.core.Timeline | undefined;
      function release() {
        releaseScrollLock?.();
        releaseScrollLock = undefined;
        finish();
      }
      const deadline = window.setTimeout(() => {
        timeline?.kill();
        release();
      }, 3000);
      window.addEventListener("pagehide", release, { once: true });
      try {
        timeline = gsap.timeline({
          onComplete: release,
          defaults: { ease: motionTokens.ease.entrance },
        });
        timeline
          .from(
            "[data-preloader-monogram]",
            {
              opacity: 0,
              scale: 0.9,
              clipPath: "inset(100% -5% -10%)",
              duration: 0.62 * timing,
            },
            0,
          )
          .from(
            "[data-preloader-label], [data-preloader-role]",
            {
              opacity: 0,
              y: 9,
              stagger: 0.06 * timing,
              duration: 0.46 * timing,
            },
            0.23 * timing,
          )
          .from(
            "[data-preloader-line]",
            { scaleX: 0, duration: 0.72 * timing },
            0.4 * timing,
          )
          .to(
            "[data-preloader-content]",
            { opacity: 0, y: -13, duration: 0.24 * timing },
            1.12 * timing,
          )
          .to(
            root,
            { yPercent: -100, duration: 0.62 * timing, ease: "power3.inOut" },
            1.29 * timing,
          );
      } catch (error) {
        timeline?.kill();
        if (process.env.NODE_ENV !== "production")
          console.error(
            "Preloader animation failed; continuing without it.",
            error,
          );
        release();
      }
      return () => {
        window.clearTimeout(deadline);
        window.removeEventListener("pagehide", release);
        timeline?.kill();
        releaseScrollLock?.();
        releaseScrollLock = undefined;
      };
    },
    {
      scope: ref,
      dependencies: [visible, reducedMotion, onComplete],
      revertOnUpdate: true,
    },
  );

  if (!visible) return null;
  return (
    <div
      ref={ref}
      className="cinematic-intro fixed inset-0 z-[100] grid place-items-center bg-background"
      aria-hidden="true"
      data-preloader
    >
      <div
        data-preloader-content
        className="grid place-items-center text-center"
      >
        <div data-preloader-monogram className="intro-monogram">
          {portfolioData.profile.initials}
        </div>
        <p data-preloader-label className="intro-name">
          {portfolioData.profile.name}
        </p>
        <p data-preloader-role className="eyebrow mt-2">
          Creative Web Developer
        </p>
        <div data-preloader-line className="intro-line" />
      </div>
    </div>
  );
}
