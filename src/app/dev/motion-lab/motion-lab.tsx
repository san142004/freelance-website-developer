"use client";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AdvancedTextReveal } from "@/components/animations/advanced-text-reveal";
import { MotionPreview } from "@/components/animations/adaptive-motion";
import { Preloader } from "@/components/animations/preloader";
import { RevealMask } from "@/components/animations/reveal-mask";
import { Parallax } from "@/components/animations/parallax";
import { SectionTransition } from "@/components/animations/section-transition";
import {
  ScrollReveal,
  StaggerReveal,
} from "@/components/animations/scroll-reveal";
import { MagneticButton } from "@/components/animations/magnetic-button";
import { ContourBackground } from "@/components/animations/contour-background";
import { TransitionLink } from "@/components/animations/transition-link";
import { useRouteTransition } from "@/components/animations/transition-provider";
import { Container } from "@/components/layout/Container";
import { SceneFallback } from "@/components/three/scene-fallback";
import { useMotionSettings } from "@/components/providers/motion-provider";
import { useScrollDirection } from "@/hooks/use-scroll-direction";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { useScrollVelocity } from "@/hooks/use-scroll-velocity";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { gsap, ScrollTrigger } from "@/lib/animations/gsap";
import { getScrollEngine } from "@/lib/animations/scroll-coordinator";
import { getScrollLockCount } from "@/lib/animations/scroll-lock";
import { useGSAP } from "@/lib/animations/gsap";
import type { MotionQuality } from "@/lib/animations/animation-config";

function Diagnostics() {
  const quality = useMotionQuality();
  const route = useRouteTransition();
  const settings = useMotionSettings();
  const progress = useScrollProgress();
  const getVelocity = useScrollVelocity();
  const getDirection = useScrollDirection();
  const [sample, setSample] = useState({
    fps: 0,
    scroll: 0,
    triggers: 0,
    visibility: "visible",
    engine: "native",
    locks: 0,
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
        engine: getScrollEngine(),
        locks: getScrollLockCount(),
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
      Motion {quality} · Preference {settings.motionPreference}
      {settings.systemReducedMotion ? " (system reduced)" : ""} · Curtain{" "}
      {route?.phase ?? "idle"} · GSAP {gsap.version} · Approx. {sample.fps} FPS
      · Scroll {sample.scroll}px · {Math.round(progress * 100)}% · Velocity{" "}
      {Math.round(getVelocity())}px/s {getDirection()} · {sample.triggers}{" "}
      triggers · {sample.engine} scroll · {sample.locks} scroll locks ·{" "}
      {sample.visibility}
    </p>
  );
}

function ScrollScrubPreview() {
  const root = useRef<HTMLDivElement>(null);
  const quality = useMotionQuality();

  useGSAP(
    () => {
      const track = root.current?.querySelector("[data-scroll-scrub-bar]");
      if (
        !root.current ||
        !track ||
        quality === "minimal" ||
        quality === "reduced"
      )
        return;
      const tween = gsap.fromTo(
        track,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top 85%",
            end: "bottom 35%",
            scrub: true,
          },
        },
      );
      return () => tween.scrollTrigger?.kill();
    },
    { scope: root, dependencies: [quality], revertOnUpdate: true },
  );

  return (
    <div ref={root} className="motion-lab-scrub" data-scroll-scrub-preview>
      <p className="eyebrow">Scroll-scrub sample</p>
      <div className="motion-lab-scrub-track" aria-hidden="true">
        <span
          data-scroll-scrub-bar
          data-static={
            quality === "minimal" || quality === "reduced" || undefined
          }
        />
      </div>
    </div>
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
          <section
            aria-labelledby="scroll-primitives-heading"
            className="motion-lab-primitives mt-8 grid gap-6"
          >
            <h2 id="scroll-primitives-heading" className="h2">
              Scroll-triggered primitives
            </h2>
            <ScrollReveal className="motion-lab-card" direction="up">
              <article>
                <p className="eyebrow">Single reveal</p>
                <h3 className="h3 mt-2">
                  Content stays readable without motion.
                </h3>
                <p className="mt-3 max-w-prose text-secondary">
                  This element uses a scoped ScrollTrigger and remains visible
                  if motion is reduced or initialization is unavailable.
                </p>
              </article>
            </ScrollReveal>
            <StaggerReveal className="motion-lab-stagger" direction="right">
              <ul className="grid gap-3 sm:grid-cols-3">
                {["Scoped", "Responsive", "Reversible"].map((item) => (
                  <li key={item} className="motion-lab-card">
                    {item}
                  </li>
                ))}
              </ul>
            </StaggerReveal>
            <ScrollScrubPreview />
          </section>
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
