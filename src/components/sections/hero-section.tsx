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
import { MagneticButton } from "@/components/animations/magnetic-button";
import { MouseSpotlight } from "@/components/animations/mouse-spotlight";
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

const subscribeToHydration = () => () => undefined;
const getHydratedSnapshot = () => true;
const getServerHydrationSnapshot = () => false;

type HeroSectionProps = {
  forcedQuality?: RenderQuality;
  sculptureEnabled?: boolean;
  liquidEnabled?: boolean;
  particlesEnabled?: boolean;
  spotlightEnabled?: boolean;
};

export function HeroSection({
  forcedQuality,
  sculptureEnabled = true,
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
  const mounted = useSyncExternalStore(
    subscribeToHydration,
    getHydratedSnapshot,
    getServerHydrationSnapshot,
  );

  return (
    <HeroAnimation>
      <section
        className="hero-section relative isolate flex min-h-[calc(100svh-80px)] items-center overflow-hidden pt-20"
        aria-labelledby="hero-heading"
      >
        <MouseSpotlight enabled={spotlightEnabled} />
        <div
          className="hero-grain pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div className="container-standard relative z-10 grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="py-16 lg:py-24">
            <p data-hero-eyebrow className="eyebrow flex items-center gap-3">
              <span
                aria-hidden="true"
                className="size-2 rotate-45 border border-accent"
              />
              {portfolioData.profile.name} — {portfolioData.profile.role}
            </p>
            <h1
              id="hero-heading"
              data-hero-headline
              className="hero-heading mt-6"
            >
              {portfolioData.profile.heroHeadline.prefix}{" "}
              <span>{portfolioData.profile.heroHeadline.emphasis}</span>{" "}
              <em>{portfolioData.profile.heroHeadline.suffix}</em>
            </h1>
            <p
              data-hero-description
              className="mt-7 max-w-xl text-body-large text-secondary"
            >
              {portfolioData.profile.introduction}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton strength={10}>
                <Link
                  data-hero-cta
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-border-accent bg-accent px-6 text-sm font-semibold text-background"
                >
                  Start a Project
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </MagneticButton>
              <MagneticButton strength={8}>
                <Link
                  data-hero-cta
                  href="/#projects"
                  className="inline-flex min-h-12 items-center justify-center rounded-sm border border-border-interactive px-6 text-sm font-semibold text-accent-light"
                >
                  Explore My Work
                </Link>
              </MagneticButton>
            </div>
          </div>

          <div
            data-hero-visual
            className="hero-visual relative -mx-5 h-[340px] sm:h-[420px] lg:mx-0 lg:h-[560px]"
            aria-hidden="true"
          >
            {!mounted || quality === "static" || reducedMotion ? (
              <SceneFallback quality="static" />
            ) : (
              <HeroCanvas
                quality={quality}
                sculptureEnabled={sculptureEnabled}
                liquidEnabled={liquidEnabled}
                particlesEnabled={
                  particlesEnabled &&
                  (motionQuality === "full" || !!forcedQuality)
                }
              />
            )}
          </div>
        </div>
        <div
          data-hero-scroll
          className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 lg:left-auto lg:right-12 lg:translate-x-0"
        >
          <ScrollIndicator />
        </div>
      </section>
    </HeroAnimation>
  );
}
