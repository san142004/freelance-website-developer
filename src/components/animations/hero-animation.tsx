"use client";
import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/animations/gsap";
import { motionTokens } from "@/lib/animations/motion-tokens";
import { useMotionQuality } from "@/hooks/use-motion-quality";

export function HeroAnimation({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const playedRef = useRef(false);
  const quality = useMotionQuality();

  useGSAP(
    (_, contextSafe) => {
      if (quality === "reduced" || !scope.current) return;

      let activeSplit: SplitText | undefined;

      const play = contextSafe?.((forceReplay = false) => {
        const root = scope.current;
        if (!root) return;
        if (playedRef.current && !forceReplay) return;
        playedRef.current = true;

        const compact = quality !== "full";
        const header = document.querySelector(".site-header");
        const headerLogo = header?.querySelector("[data-header-logo]");
        const headerNavItems = header?.querySelectorAll(
          "[data-header-nav-item]",
        );
        const headerActions = header?.querySelectorAll("[data-header-action]");
        const heading = root.querySelector<HTMLElement>("[data-hero-headline]");
        if (!heading) return;

        try {
          const tl = gsap.timeline({
            defaults: {
              ease: motionTokens.ease.entrance,
              clearProps: "transform,opacity",
            },
          });

          if (headerLogo || headerNavItems?.length || headerActions?.length) {
            if (headerLogo) {
              tl.from(
                headerLogo,
                {
                  y: compact ? 0 : -8,
                  opacity: 0.65,
                  duration: 0.36,
                  immediateRender: false,
                },
                0,
              );
            }
            if (headerNavItems?.length) {
              tl.from(
                headerNavItems,
                {
                  y: compact ? 0 : -6,
                  opacity: 0.65,
                  duration: 0.32,
                  stagger: 0.035,
                  immediateRender: false,
                },
                0.04,
              );
            }
            if (headerActions?.length) {
              tl.from(
                headerActions,
                {
                  y: compact ? 0 : -6,
                  opacity: 0.65,
                  duration: 0.32,
                  stagger: 0.05,
                  immediateRender: false,
                },
                0.08,
              );
            }
          } else if (header) {
            tl.from(
              header,
              {
                y: compact ? 0 : -9,
                opacity: 0.72,
                duration: 0.38,
                immediateRender: false,
              },
              0,
            );
          }

          let headlineTargets: gsap.TweenTarget = compact
            ? heading
            : heading.children;
          if (!compact) {
            try {
              activeSplit?.revert();
              activeSplit = SplitText.create(heading, {
                type: "lines",
                tag: "span",
                linesClass: "text-reveal-line",
              });
              if (activeSplit.lines.length) {
                headlineTargets = activeSplit.lines;
              }
            } catch {
              activeSplit?.revert();
              activeSplit = undefined;
            }
          }

          tl.from(
            "[data-hero-eyebrow]",
            {
              opacity: 0.5,
              y: 12,
              duration: motionTokens.duration.standard,
              immediateRender: false,
            },
            0.04,
          )
            .from(
              headlineTargets,
              {
                opacity: 0.55,
                y: compact ? 6 : 16,
                duration: compact ? 0.35 : 0.62,
                stagger: 0.08,
                immediateRender: false,
              },
              0.08,
            )
            .from(
              "[data-hero-description], [data-hero-cta]",
              {
                opacity: 0.6,
                y: 10,
                duration: motionTokens.duration.standard,
                stagger: motionTokens.stagger.text,
                immediateRender: false,
              },
              0.28,
            )
            .from(
              "[data-hero-scroll]",
              {
                opacity: 0.55,
                y: 5,
                duration: 0.3,
                immediateRender: false,
              },
              0.44,
            );
        } catch (error) {
          if (process.env.NODE_ENV !== "production") {
            console.error("HeroAnimation failed; keeping static hero.", error);
          }
        }
      });

      if (!play) return;
      const handleReplay = () => play(true);
      const handleIntroReady = () => play(false);
      document.addEventListener("portfolio-hero-replay", handleReplay);

      if (
        !document.querySelector("[data-preloader]:not([data-intro-complete])")
      ) {
        play(false);
      } else {
        document.addEventListener("portfolio-intro-ready", handleIntroReady, {
          once: true,
        });
      }

      return () => {
        activeSplit?.revert();
        document.removeEventListener("portfolio-intro-ready", handleIntroReady);
        document.removeEventListener("portfolio-hero-replay", handleReplay);
      };
    },
    { scope, dependencies: [quality], revertOnUpdate: true },
  );
  return <div ref={scope}>{children}</div>;
}
