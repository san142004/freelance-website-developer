"use client";

import dynamic from "next/dynamic";
import { TransitionLink as Link } from "@/components/animations/transition-link";
import { useSyncExternalStore } from "react";
import { ArrowRight } from "lucide-react";
import {
  useRenderQuality,
  type RenderQuality,
} from "@/hooks/use-render-quality";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { HeroAnimation } from "@/components/animations/hero-animation";
import { HeroParallax } from "@/components/animations/hero/hero-parallax";
import { HeroSpotlight } from "@/components/animations/hero/hero-spotlight";
import { MagneticButton } from "@/components/animations/magnetic-button";
import { ScrollIndicator } from "@/components/animations/scroll-indicator";
import { SceneFallback } from "@/components/three/scene-fallback";
import { portfolioData } from "@/data/portfolio";

const HeroCanvas = dynamic(
  () =>
    import("@/components/three/hero-canvas").then(
      (module) => module.HeroCanvas,
    ),
  {
    ssr: false,
    loading: () => <SceneFallback quality="static" />,
  },
);

function subscribeToIntro(callback: () => void) {
  document.addEventListener("portfolio-intro-ready", callback);
  return () => document.removeEventListener("portfolio-intro-ready", callback);
}

const getIntroSnapshot = () =>
  !document.querySelector("[data-preloader]:not([data-intro-complete])");
const getServerIntroSnapshot = () => false;

type HeroSectionProps = {
  forcedQuality?: RenderQuality;
  liquidEnabled?: boolean;
  particlesEnabled?: boolean;
  spotlightEnabled?: boolean;
};

export function HeroSection({
  forcedQuality,
  liquidEnabled = true,
  particlesEnabled = true,
  spotlightEnabled = true,
}: HeroSectionProps) {
  const motionQuality = useMotionQuality();
  const detected = useRenderQuality(forcedQuality);
  const quality =
    forcedQuality ??
    (motionQuality === "minimal" || motionQuality === "reduced"
      ? "static"
      : motionQuality === "balanced" && detected === "high"
        ? "medium"
        : detected);
  const reducedMotion = useReducedMotion();
  const introReady = useSyncExternalStore(
    subscribeToIntro,
    getIntroSnapshot,
    getServerIntroSnapshot,
  );
  const useAnimatedMobileFallback =
    !forcedQuality && motionQuality === "minimal" && !reducedMotion;

  return (
    <HeroAnimation>
      <section className="hero-section" aria-labelledby="hero-heading">
        <div data-hero-visual className="hero-visual" aria-hidden="true">
          <HeroParallax className="h-full w-full">
            {!introReady || quality === "static" || reducedMotion ? (
              <SceneFallback
                quality={
                  reducedMotion
                    ? "static"
                    : useAnimatedMobileFallback
                      ? "low"
                      : "static"
                }
                animated={useAnimatedMobileFallback}
                particlesEnabled={particlesEnabled && !reducedMotion}
              />
            ) : (
              <HeroCanvas
                quality={quality}
                liquidEnabled={liquidEnabled}
                spotlightEnabled={spotlightEnabled}
                particlesEnabled={
                  particlesEnabled &&
                  (motionQuality === "full" || !!forcedQuality)
                }
              />
            )}
          </HeroParallax>
          <HeroSpotlight
            enabled={
              spotlightEnabled &&
              !reducedMotion &&
              (motionQuality === "full" || !!forcedQuality)
            }
          />
        </div>
        <div className="hero-shade" aria-hidden="true" />
        <div
          className="hero-grain pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div className="container-standard hero-content">
          <div>
            <p data-hero-eyebrow className="eyebrow flex items-center gap-3">
              <span
                aria-hidden="true"
                className="size-2 rotate-45 border border-accent"
              />
              {portfolioData.profile.name} — {portfolioData.profile.role}
            </p>
            <h1 id="hero-heading" data-hero-headline className="hero-heading">
              <span>{portfolioData.profile.heroHeadline.prefix}</span>{" "}
              <span>{portfolioData.profile.heroHeadline.emphasis}</span>{" "}
              <em>{portfolioData.profile.heroHeadline.suffix}</em>
            </h1>
            <p
              data-hero-description
              className="hero-description text-body-large text-secondary"
            >
              {portfolioData.profile.introduction}
            </p>
            <div className="hero-actions flex flex-wrap items-center">
              <MagneticButton strength={10}>
                <Link
                  data-hero-cta
                  href="/contact"
                  className="hero-cta-primary inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-border-accent bg-accent px-6 text-sm font-semibold text-background"
                >
                  Start a Project
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="hero-cta-arrow"
                  />
                </Link>
              </MagneticButton>
              <MagneticButton strength={8}>
                <Link
                  data-hero-cta
                  href="/#projects"
                  className="hero-cta-secondary inline-flex min-h-12 items-center justify-center rounded-sm border border-border-interactive px-6 text-sm font-semibold text-accent-light"
                >
                  Explore My Work
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
        <div className="container-standard hero-utilities">
          <div data-hero-scroll>
            <ScrollIndicator />
          </div>
        </div>
      </section>
    </HeroAnimation>
  );
}
