"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { motionTokens } from "@/lib/animations/motion-tokens";
import { portfolioData } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function Preloader({ onComplete }: { onComplete?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const finished = useRef(false);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || finished.current) return;
      const finish = () => {
        if (finished.current) return;
        finished.current = true;
        root.dataset.introComplete = "true";
        try {
          sessionStorage.setItem("royal-preloader-seen", "true");
        } catch {}
        setVisible(false);
        document.dispatchEvent(new Event("portfolio-intro-ready"));
        onComplete?.();
      };
      let skip = false;
      try {
        skip =
          !!onComplete &&
          sessionStorage.getItem("royal-preloader-seen") === "true";
      } catch {}
      if (
        skip ||
        reducedMotion ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        getComputedStyle(root).visibility === "hidden"
      ) {
        finish();
        return;
      }

      const compact = window.matchMedia("(max-width: 767px)").matches;
      const timing = compact ? 0.53 : 1;
      const overflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      let timeline: gsap.core.Timeline | undefined;
      function release() {
        document.body.style.overflow = overflow;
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
      } catch {
        timeline?.kill();
        release();
      }
      return () => {
        window.clearTimeout(deadline);
        window.removeEventListener("pagehide", release);
        timeline?.kill();
        if (!finished.current) document.body.style.overflow = overflow;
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
