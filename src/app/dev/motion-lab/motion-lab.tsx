"use client";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { AdvancedTextReveal } from "@/components/animations/advanced-text-reveal";
import { MotionPreview } from "@/components/animations/adaptive-motion";
import { Preloader } from "@/components/animations/preloader";
import { RevealMask } from "@/components/animations/reveal-mask";
import { Parallax } from "@/components/animations/parallax";
import { SectionTransition } from "@/components/animations/section-transition";
import { MagneticButton } from "@/components/animations/magnetic-button";
import { ContourBackground } from "@/components/animations/contour-background";
import { TransitionLink } from "@/components/animations/transition-link";
import { useRouteTransition } from "@/components/animations/transition-provider";
import { Container } from "@/components/layout/Container";
import { SceneFallback } from "@/components/three/scene-fallback";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { gsap, ScrollTrigger } from "@/lib/animations/gsap";
import type { MotionQuality } from "@/lib/animations/animation-config";

function Diagnostics() {
  const quality = useMotionQuality();
  const route = useRouteTransition();
  const [sample, setSample] = useState({
    fps: 0,
    scroll: 0,
    triggers: 0,
    visibility: "visible",
  });
  useEffect(() => {
    let frames = 0;
    let previous = performance.now();
    const measure = () => {
      frames++;
    };
    gsap.ticker.add(measure);
    const timer = window.setInterval(() => {
      const now = performance.now();
      setSample({
        fps: document.hidden
          ? 0
          : Math.round((frames * 1000) / (now - previous)),
        scroll: Math.round(window.scrollY),
        triggers: ScrollTrigger.getAll().length,
        visibility: document.visibilityState,
      });
      frames = 0;
      previous = now;
    }, 1000);
    return () => {
      gsap.ticker.remove(measure);
      window.clearInterval(timer);
    };
  }, []);
  return (
    <p data-motion-diagnostics>
      Motion {quality} · Curtain {route?.phase ?? "idle"} · Approx. {sample.fps}{" "}
      FPS · Scroll {sample.scroll}px · {sample.triggers} triggers ·{" "}
      {sample.visibility}
    </p>
  );
}

export function MotionLab({ children }: { children: ReactNode }) {
  const quality = useMotionQuality();
  const [forced, setForced] = useState<MotionQuality | undefined>();
  const [intro, setIntro] = useState(false);
  const [staticVisual, setStaticVisual] = useState(false);
  const [replay, setReplay] = useState(0);
  const route = useRouteTransition();
  const onIntroComplete = useCallback(() => setIntro(false), []);
  const active = quality === "reduced" ? quality : (forced ?? quality);
  const canPreview =
    (active === "full" || active === "balanced") &&
    (quality === "full" || quality === "balanced");
  return (
    <MotionPreview quality={active}>
      <main id="main-content" className="project-page motion-lab">
        {intro && <Preloader onComplete={onIntroComplete} />}
        <Container>
          <p className="eyebrow">Development preview</p>
          <h1 className="project-display">
            Motion <em>Lab</em>
          </h1>
          <p className="project-lede">
            Preview the curtain, responsive motion tiers and animation
            fallbacks.
          </p>
          <div className="motion-lab-controls">
            <label>
              Motion quality{" "}
              <select
                className="border border-accent-dark bg-surface px-3 py-2"
                value={forced ?? "auto"}
                onChange={(event) =>
                  setForced(
                    event.target.value === "auto"
                      ? undefined
                      : (event.target.value as MotionQuality),
                  )
                }
              >
                <option value="auto">Automatic</option>
                <option value="full">Full</option>
                <option value="balanced">Balanced</option>
                <option value="minimal">Minimal</option>
                <option value="reduced">Reduced</option>
              </select>
            </label>
            <button
              type="button"
              onClick={() => setIntro(true)}
              disabled={intro || route?.phase !== "idle"}
            >
              Replay intro
            </button>
            <button
              type="button"
              onClick={() => route?.preview()}
              disabled={!canPreview || intro}
            >
              Preview curtain
            </button>
            <button
              type="button"
              onClick={() => route?.preview("slow")}
              disabled={!canPreview || intro}
            >
              Preview slow route
            </button>
            <button
              type="button"
              onClick={() => route?.preview("cancel")}
              disabled={!canPreview || intro}
            >
              Preview cancellation
            </button>
            <button type="button" onClick={() => setReplay((key) => key + 1)}>
              Replay reveals
            </button>
            <button
              type="button"
              onClick={() => setStaticVisual((value) => !value)}
              aria-pressed={staticVisual}
            >
              Static scene fallback
            </button>
          </div>
          <Diagnostics />
          <div
            key={replay}
            className="motion-lab-card relative isolate mt-8 overflow-hidden"
          >
            <ContourBackground />
            <AdvancedTextReveal as="h2" className="h2">
              Precision in <em>Motion</em>
            </AdvancedTextReveal>
            <AdvancedTextReveal type="words" className="project-lede">
              Cinematic reveals with readable typography.
            </AdvancedTextReveal>
            <AdvancedTextReveal type="chars" as="p" className="eyebrow mb-4">
              Royal
            </AdvancedTextReveal>
            <MagneticButton>
              <TransitionLink className="project-action" href="/about">
                Open About
              </TransitionLink>
            </MagneticButton>
            <div className="project-links">
              <a href="#lab-mask" className="project-action">
                Jump to mask
              </a>
              <a
                href="https://example.com"
                target="_blank"
                rel="noopener noreferrer"
                className="project-action"
              >
                External link sample
              </a>
              <TransitionLink
                href="#lab-mask"
                className="project-action"
                data-project-cursor="previous"
              >
                Previous cursor sample
              </TransitionLink>
            </div>
            <div id="lab-mask" className="mt-8 scroll-mt-28">
              <RevealMask direction="horizontal" tone="gold">
                <Parallax className="motion-lab-visual" distance={18}>
                  <p className="h2">Gold image mask</p>
                </Parallax>
              </RevealMask>
            </div>
            {staticVisual && (
              <div className="relative h-80 mt-6">
                <SceneFallback quality="static" />
              </div>
            )}
          </div>
        </Container>
        <SectionTransition variant="sheen" />
        {children}
      </main>
    </MotionPreview>
  );
}
