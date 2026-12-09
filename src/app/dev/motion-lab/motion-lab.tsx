"use client";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { AdvancedTextReveal } from "@/components/animations/advanced-text-reveal";
import { MotionPreview } from "@/components/animations/adaptive-motion";
import {
  CinematicIntro,
  type CinematicIntroProps,
} from "@/components/animations/intro/cinematic-intro";
import {
  type IntroPreviewStage,
  type IntroTimingMode,
} from "@/components/animations/intro/intro-timeline";
import { HeroBackgroundFallback } from "@/components/animations/hero/hero-background-fallback";
import { HeroSpotlight } from "@/components/animations/hero/hero-spotlight";
import {
  LiquidGoldScene,
  type HeroDiagnosticsSnapshot,
} from "@/components/animations/hero/liquid-gold-scene";
import type { RenderQuality } from "@/hooks/use-render-quality";
import { HeroAnimation } from "@/components/animations/hero-animation";
import { ScrollScrub } from "@/components/animations/scroll/scroll-scrub";
import { StickyStorytelling } from "@/components/animations/scroll/sticky-storytelling";
import { AnimatedPath } from "@/components/animations/svg/animated-path";
import { ImageMaskReveal } from "@/components/animations/media/image-mask-reveal";
import { ImageParallax } from "@/components/animations/media/image-parallax";
import { KineticHeading } from "@/components/animations/typography/kinetic-heading";
import { ScrollTextHighlight } from "@/components/animations/typography/scroll-text-highlight";
import { VelocityMarquee } from "@/components/animations/typography/velocity-marquee";
import { type ScrollRevealPreset } from "@/lib/animations/reveal-presets";
import { SpMonogram } from "@/components/branding/sp-monogram";
import { RevealMask } from "@/components/animations/reveal-mask";
import { Parallax } from "@/components/animations/parallax";
import { SectionTransition } from "@/components/animations/section-transition";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { StaggerReveal } from "@/components/animations/stagger-reveal";
import { MagneticButton } from "@/components/animations/magnetic-button";
import { ContourBackground } from "@/components/animations/contour-background";
import { TransitionLink } from "@/components/animations/transition-link";
import { useRouteTransition } from "@/components/animations/transition-provider";
import { Container } from "@/components/layout/Container";
import { SceneFallback } from "@/components/three/scene-fallback";
import { useMotionSettings } from "@/components/providers/motion-provider";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import {
  gsap,
  isGsapRegistered,
  ScrollTrigger,
  useGSAP,
} from "@/lib/animations/gsap";
import {
  getScrollEngine,
  getScrollSample,
} from "@/lib/animations/scroll-coordinator";
import { getScrollLockCount } from "@/lib/animations/scroll-lock";
import {
  getIntroDiagnostics,
  subscribeToIntroDiagnostics,
  type IntroDiagnostics,
} from "@/lib/animations/intro-controller";
import type { MotionQuality } from "@/lib/animations/animation-config";

const serverIntroDiag: IntroDiagnostics = {
  state: "idle",
  progress: 0,
  durationMs: 0,
  overlayActive: false,
  scrollLockOwned: false,
};

function useIntroDiagnostics() {
  return useSyncExternalStore(
    subscribeToIntroDiagnostics,
    getIntroDiagnostics,
    () => serverIntroDiag,
  );
}

function Diagnostics() {
  const quality = useMotionQuality();
  const route = useRouteTransition();
  const settings = useMotionSettings();
  const [sample, setSample] = useState({
    fps: 0,
    scroll: 0,
    progress: 0,
    velocity: 0,
    direction: "idle",
    triggers: 0,
    visibility: "visible",
    engine: "native",
    locks: 0,
    gsapReady: false,
  });
  useEffect(() => {
    let frames = 0;
    let previous = performance.now();
    const measure = () => {
      frames++;
    };
    gsap.ticker.add(measure);
    const updateSample = () => {
      const now = performance.now();
      const elapsed = Math.max(now - previous, 1);
      const scrollSample = getScrollSample();
      const next = {
        fps: document.hidden ? 0 : Math.round((frames * 1000) / elapsed),
        scroll: Math.round(scrollSample.position),
        progress: Math.round(scrollSample.progress * 100),
        velocity: Math.round(scrollSample.velocity),
        direction: scrollSample.direction,
        triggers: ScrollTrigger.getAll().length,
        visibility: document.visibilityState,
        engine: getScrollEngine(),
        locks: getScrollLockCount(),
        gsapReady: isGsapRegistered(),
      };
      frames = 0;
      previous = now;
      setSample((current) =>
        current.fps === next.fps &&
        current.scroll === next.scroll &&
        current.progress === next.progress &&
        current.velocity === next.velocity &&
        current.direction === next.direction &&
        current.triggers === next.triggers &&
        current.visibility === next.visibility &&
        current.engine === next.engine &&
        current.locks === next.locks &&
        current.gsapReady === next.gsapReady
          ? current
          : next,
      );
    };
    const timer = window.setInterval(updateSample, 500);
    return () => {
      gsap.ticker.remove(measure);
      window.clearInterval(timer);
    };
  }, []);
  return (
    <p data-motion-diagnostics>
      Motion {quality} · Preference {settings.motionPreference}
      {settings.systemReducedMotion ? " (system reduced)" : ""} · Curtain{" "}
      {route?.phase ?? "idle"} · GSAP {gsap.version}{" "}
      {sample.gsapReady ? "ready" : "inactive"} · Approx. {sample.fps} FPS ·
      Scroll {sample.scroll}px · {sample.progress}% · Velocity {sample.velocity}
      px/s {sample.direction} · {sample.triggers} triggers · {sample.engine}{" "}
      scroll · {sample.locks} scroll locks · {sample.visibility}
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
  const [introConfig, setIntroConfig] = useState<Omit<
    CinematicIntroProps,
    "onComplete"
  > | null>(null);
  const [heroDemoKey, setHeroDemoKey] = useState(0);
  const [timingMode, setTimingMode] = useState<IntroTimingMode>("auto");
  const [activePreset, setActivePreset] =
    useState<ScrollRevealPreset>("editorial-up");
  const [heroQuality, setHeroQuality] = useState<RenderQuality>("high");
  const [waveAmplitude, setWaveAmplitude] = useState(1);
  const [heroFrequency, setHeroFrequency] = useState(1);
  const [heroIntensity, setHeroIntensity] = useState(1);
  const [heroSpeed, setHeroSpeed] = useState(1);
  const [simulateHeroSignals, setSimulateHeroSignals] = useState(false);
  const [simScrollProgress, setSimScrollProgress] = useState(0);
  const [simScrollVelocity, setSimScrollVelocity] = useState(0);
  const [simPointerX, setSimPointerX] = useState(0.76);
  const [simPointerY, setSimPointerY] = useState(0.36);
  const [simulateWebglFailure, setSimulateWebglFailure] = useState(false);
  const [forceHeroStatic, setForceHeroStatic] = useState(false);
  const [heroDiag, setHeroDiag] = useState<HeroDiagnosticsSnapshot>({
    quality: "high",
    dpr: 1,
    webglAvailable: true,
    width: 0,
    height: 0,
    visible: true,
    shaderReady: false,
    scrollProgress: 0,
    normalizedVelocity: 0,
    fps: 0,
  });
  const [staticVisual, setStaticVisual] = useState(false);
  const [replay, setReplay] = useState(0);
  const route = useRouteTransition();
  const introDiag = useIntroDiagnostics();
  const onIntroComplete = useCallback(() => setIntroConfig(null), []);
  const launchIntro = (
    previewStage: IntroPreviewStage = "full",
    overrides?: Partial<Omit<CinematicIntroProps, "onComplete">>,
  ) => {
    setIntroConfig({
      replay: true,
      previewStage,
      timingMode,
      ...overrides,
    });
  };
  const active = quality === "reduced" ? quality : (forced ?? quality);
  const canPreview =
    (active === "full" || active === "balanced") &&
    (quality === "full" || quality === "balanced");
  const introActive = introConfig !== null;
  return (
    <MotionPreview quality={active}>
      {introConfig && (
        <CinematicIntro {...introConfig} onComplete={onIntroComplete} />
      )}
      <main id="main-content" className="project-page motion-lab">
        <Container>
          <p className="eyebrow">Development preview</p>
          <h1 className="project-display">
            Motion <em>Lab</em>
          </h1>
          <p className="project-lede">
            Preview the cinematic opening, curtain, responsive motion tiers and
            animation fallbacks.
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
              onClick={() => launchIntro("full")}
              disabled={introActive || route?.phase !== "idle"}
            >
              Replay intro
            </button>
            <button
              type="button"
              onClick={() => route?.preview()}
              disabled={!canPreview || introActive}
            >
              Preview curtain
            </button>
            <button
              type="button"
              onClick={() => route?.preview("slow")}
              disabled={!canPreview || introActive}
            >
              Preview slow route
            </button>
            <button
              type="button"
              onClick={() => route?.preview("cancel")}
              disabled={!canPreview || introActive}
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
            aria-labelledby="cinematic-opening-heading"
            className="motion-lab-card mt-8 grid gap-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <p className="eyebrow">Phase A2 · Cinematic opening</p>
                <h2 id="cinematic-opening-heading" className="h2 mt-2">
                  SP Monogram &amp; Opening Controls
                </h2>
              </div>
              <p className="text-sm text-secondary" data-intro-diagnostics>
                Intro {introDiag.state} · Quality {active} · Progress{" "}
                {Math.round(introDiag.progress * 100)}% · Duration{" "}
                {introDiag.durationMs}ms · Lock{" "}
                {introDiag.scrollLockOwned ? "owned" : "released"} · Overlay{" "}
                {introDiag.overlayActive ? "active" : "inactive"}
              </p>
            </div>
            <div className="motion-lab-controls my-0">
              <label>
                Timing mode{" "}
                <select
                  className="border border-accent-dark bg-surface px-3 py-2"
                  value={timingMode}
                  onChange={(event) =>
                    setTimingMode(event.target.value as IntroTimingMode)
                  }
                >
                  <option value="auto">Auto</option>
                  <option value="desktop">Desktop timing</option>
                  <option value="mobile">Mobile timing</option>
                </select>
              </label>
              <button
                type="button"
                onClick={() => launchIntro("monogram")}
                disabled={introActive}
              >
                Preview monogram
              </button>
              <button
                type="button"
                onClick={() => launchIntro("metallic")}
                disabled={introActive}
              >
                Preview metallic sweep
              </button>
              <button
                type="button"
                onClick={() => launchIntro("name")}
                disabled={introActive}
              >
                Preview name reveal
              </button>
              <button
                type="button"
                onClick={() => launchIntro("line")}
                disabled={introActive}
              >
                Preview gold line
              </button>
              <button
                type="button"
                onClick={() => launchIntro("curtain")}
                disabled={introActive}
              >
                Preview opening curtain
              </button>
              <button
                type="button"
                onClick={() => {
                  setHeroDemoKey((value) => value + 1);
                  document.dispatchEvent(new Event("portfolio-hero-replay"));
                }}
              >
                Preview hero entrance
              </button>
              <button
                type="button"
                onClick={() =>
                  launchIntro("full", { simulateInterruption: true })
                }
                disabled={introActive}
              >
                Simulate interruption
              </button>
              <button
                type="button"
                onClick={() => launchIntro("full", { simulateFailure: true })}
                disabled={introActive}
              >
                Simulate failure
              </button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="border border-border-subtle p-5">
                <p className="eyebrow mb-3">Static monogram preview</p>
                <div className="flex items-center gap-5">
                  <SpMonogram className="h-16 w-24" decorative={false} />
                  <div>
                    <p className="font-display text-xl text-primary">
                      Sanchit Pawar
                    </p>
                    <p className="text-xs tracking-[0.14em] text-secondary uppercase">
                      Independent Web Developer
                    </p>
                  </div>
                </div>
              </div>
              <HeroAnimation key={heroDemoKey}>
                <div className="border border-border-subtle p-5">
                  <p data-hero-eyebrow className="eyebrow">
                    Hero coordination preview
                  </p>
                  <p
                    data-hero-headline
                    className="font-display mt-2 text-2xl text-primary"
                  >
                    <span>Crafting Digital</span>{" "}
                    <em className="text-accent-light">Experiences</em>
                  </p>
                  <p
                    data-hero-description
                    className="mt-2 text-sm text-secondary"
                  >
                    Coordinated with opening curtain exit.
                  </p>
                  <div className="mt-3 flex gap-2">
                    <span
                      data-hero-cta
                      className="inline-block border border-border-accent px-3 py-1 text-xs text-accent-light"
                    >
                      CTA Ready
                    </span>
                    <span
                      data-hero-scroll
                      className="inline-block px-2 py-1 text-xs text-secondary"
                    >
                      Scroll Ready
                    </span>
                  </div>
                </div>
              </HeroAnimation>
            </div>
          </section>
          <section
            aria-labelledby="liquid-gold-hero-heading"
            className="motion-lab-card mt-8 grid gap-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <p className="eyebrow">Phase A3 · Liquid Gold Hero</p>
                <h2 id="liquid-gold-hero-heading" className="h2 mt-2">
                  Shader Preview &amp; Quality Lab
                </h2>
              </div>
              <p className="text-sm text-secondary" data-hero-lab-diagnostics>
                Quality {heroDiag.quality} · DPR {heroDiag.dpr.toFixed(2)} ·
                WebGL {heroDiag.webglAvailable ? "available" : "unavailable"} ·
                Size {heroDiag.width}×{heroDiag.height} · Visible{" "}
                {heroDiag.visible ? "yes" : "no"} · Shader{" "}
                {heroDiag.shaderReady ? "ready" : "fallback"} · Scroll{" "}
                {Math.round(heroDiag.scrollProgress * 100)}% · Velocity{" "}
                {heroDiag.normalizedVelocity.toFixed(2)} · FPS {heroDiag.fps}
              </p>
            </div>
            <div className="motion-lab-controls">
              <label>
                Hero quality{" "}
                <select
                  data-hero-quality-select
                  className="border border-accent-dark bg-surface px-3 py-2"
                  value={heroQuality}
                  onChange={(event) =>
                    setHeroQuality(event.target.value as RenderQuality)
                  }
                >
                  <option value="high">High (Full Desktop)</option>
                  <option value="medium">Medium (Balanced)</option>
                  <option value="low">Low (Mobile)</option>
                  <option value="static">Static (Reduced)</option>
                </select>
              </label>
              <button
                type="button"
                onClick={() => {
                  setHeroDemoKey((key) => key + 1);
                  document.dispatchEvent(new Event("portfolio-hero-replay"));
                }}
              >
                Replay hero entrance
              </button>
              <button
                type="button"
                aria-pressed={forceHeroStatic}
                onClick={() => setForceHeroStatic((value) => !value)}
              >
                {forceHeroStatic ? "Show WebGL hero" : "Force static fallback"}
              </button>
              <button
                type="button"
                data-hero-simulate-failure
                aria-pressed={simulateWebglFailure}
                onClick={() => setSimulateWebglFailure((value) => !value)}
              >
                {simulateWebglFailure
                  ? "Restore WebGL context"
                  : "Simulate WebGL failure"}
              </button>
              <button
                type="button"
                aria-pressed={simulateHeroSignals}
                onClick={() => setSimulateHeroSignals((value) => !value)}
              >
                {simulateHeroSignals
                  ? "Use live scroll & pointer"
                  : "Simulate scroll & pointer"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setHeroQuality("high");
                  setWaveAmplitude(1);
                  setHeroFrequency(1);
                  setHeroIntensity(1);
                  setHeroSpeed(1);
                  setSimulateHeroSignals(false);
                  setSimScrollProgress(0);
                  setSimScrollVelocity(0);
                  setSimPointerX(0.76);
                  setSimPointerY(0.36);
                  setSimulateWebglFailure(false);
                  setForceHeroStatic(false);
                }}
              >
                Reset shader defaults
              </button>
            </div>
            <div className="grid gap-4 text-xs text-secondary md:grid-cols-2 lg:grid-cols-4">
              <label className="grid gap-1">
                <span>Wave amplitude ({waveAmplitude.toFixed(2)})</span>
                <input
                  type="range"
                  min={0.2}
                  max={2}
                  step={0.05}
                  value={waveAmplitude}
                  onChange={(event) =>
                    setWaveAmplitude(Number(event.target.value))
                  }
                />
              </label>
              <label className="grid gap-1">
                <span>Wave frequency ({heroFrequency.toFixed(2)})</span>
                <input
                  type="range"
                  min={0.4}
                  max={2}
                  step={0.05}
                  value={heroFrequency}
                  onChange={(event) =>
                    setHeroFrequency(Number(event.target.value))
                  }
                />
              </label>
              <label className="grid gap-1">
                <span>Wave intensity ({heroIntensity.toFixed(2)})</span>
                <input
                  type="range"
                  min={0.3}
                  max={1.8}
                  step={0.05}
                  value={heroIntensity}
                  onChange={(event) =>
                    setHeroIntensity(Number(event.target.value))
                  }
                />
              </label>
              <label className="grid gap-1">
                <span>Flow speed ({heroSpeed.toFixed(2)})</span>
                <input
                  type="range"
                  min={0.2}
                  max={2}
                  step={0.05}
                  value={heroSpeed}
                  onChange={(event) => setHeroSpeed(Number(event.target.value))}
                />
              </label>
              <label className="grid gap-1">
                <span>
                  Simulated scroll ({Math.round(simScrollProgress * 100)}%)
                </span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={simScrollProgress}
                  onChange={(event) => {
                    setSimulateHeroSignals(true);
                    setSimScrollProgress(Number(event.target.value));
                  }}
                />
              </label>
              <label className="grid gap-1">
                <span>Simulated velocity ({simScrollVelocity} px/s)</span>
                <input
                  type="range"
                  min={-2400}
                  max={2400}
                  step={60}
                  value={simScrollVelocity}
                  onChange={(event) => {
                    setSimulateHeroSignals(true);
                    setSimScrollVelocity(Number(event.target.value));
                  }}
                />
              </label>
              <label className="grid gap-1">
                <span>Simulated pointer X ({simPointerX.toFixed(2)})</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={simPointerX}
                  onChange={(event) => {
                    setSimulateHeroSignals(true);
                    setSimPointerX(Number(event.target.value));
                  }}
                />
              </label>
              <label className="grid gap-1">
                <span>Simulated pointer Y ({simPointerY.toFixed(2)})</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={simPointerY}
                  onChange={(event) => {
                    setSimulateHeroSignals(true);
                    setSimPointerY(Number(event.target.value));
                  }}
                />
              </label>
            </div>
            <section
              aria-label="Liquid Gold shader interactive stage"
              data-hero-lab-stage
              className="relative isolate h-72 overflow-hidden border border-border-subtle bg-background md:h-80"
            >
              {forceHeroStatic ? (
                <div
                  className="relative h-full w-full"
                  data-hero-rendering="fallback"
                >
                  <HeroBackgroundFallback quality="static" />
                </div>
              ) : (
                <LiquidGoldScene
                  quality={heroQuality}
                  waveAmplitude={waveAmplitude}
                  frequency={heroFrequency}
                  intensity={heroIntensity}
                  speed={heroSpeed}
                  simulatedScrollProgress={
                    simulateHeroSignals ? simScrollProgress : undefined
                  }
                  simulatedScrollVelocity={
                    simulateHeroSignals ? simScrollVelocity : undefined
                  }
                  simulatedPointer={
                    simulateHeroSignals
                      ? { x: simPointerX, y: simPointerY }
                      : undefined
                  }
                  simulateFailure={simulateWebglFailure}
                  onDiagnostics={setHeroDiag}
                />
              )}
              <HeroSpotlight
                enabled={!forceHeroStatic && heroQuality !== "static"}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none relative z-20 flex h-full flex-col justify-between p-5"
              >
                <p className="eyebrow">
                  Liquid Gold — Interactive Digital Canvas
                </p>
                <div>
                  <p className="font-display text-2xl text-primary">
                    Crafting Digital{" "}
                    <em className="text-accent-light">Experiences</em>
                  </p>
                  <p className="mt-1 text-xs text-secondary">
                    Move pointer or adjust shader uniforms to inspect strand
                    motion.
                  </p>
                </div>
              </div>
            </section>
          </section>
          <section
            aria-labelledby="a4-scroll-storytelling-heading"
            className="motion-lab-card mt-8 grid gap-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <p className="eyebrow">
                  Phase A4 · Kinetic Typography &amp; Scroll Storytelling
                </p>
                <h2 id="a4-scroll-storytelling-heading" className="h2 mt-2">
                  Scroll Choreography Lab
                </h2>
              </div>
              <p className="text-sm text-secondary" data-a4-lab-diagnostics>
                Preset {activePreset} · Quality {active} · SplitText{" "}
                {active === "minimal" || active === "reduced"
                  ? "static"
                  : "active (tag: span)"}
              </p>
            </div>
            <div className="motion-lab-controls">
              <label>
                Reveal preset{" "}
                <select
                  data-a4-preset-select
                  className="border border-accent-dark bg-surface px-3 py-2"
                  value={activePreset}
                  onChange={(event) =>
                    setActivePreset(event.target.value as ScrollRevealPreset)
                  }
                >
                  <option value="editorial-up">Editorial Up</option>
                  <option value="horizontal-left">Horizontal Left</option>
                  <option value="horizontal-right">Horizontal Right</option>
                  <option value="scale">Scale Depth</option>
                  <option value="mask">Clip Mask</option>
                </select>
              </label>
            </div>
            <KineticHeading
              eyebrow="Scroll Choreography"
              title={
                <>
                  Ideas Into <em className="text-accent-light">Experiences</em>
                </>
              }
              description="Masked serif lines, selective character eyebrows, and word-level stagger stay legible and responsive."
            />
            <ScrollTextHighlight>
              Thoughtful scroll velocity, masked editorial typography, and drawn
              champagne-gold SVG rules guide reading pacing without delaying
              interactive links.
            </ScrollTextHighlight>
            <AnimatedPath variant="horizontal" selfAnimated scrub />
            <div className="grid gap-6 md:grid-cols-2">
              <ImageMaskReveal direction="clip" tone="gold">
                <ImageParallax distance={12}>
                  <div className="grid h-44 place-items-center border border-border-accent bg-secondary p-6 text-center">
                    <p className="font-display text-2xl text-accent-light">
                      Clip Mask &amp; Parallax Frame
                    </p>
                  </div>
                </ImageParallax>
              </ImageMaskReveal>
              <ScrollScrub
                fromVars={{ x: -16, opacity: 0.78 }}
                toVars={{ x: 16, opacity: 1 }}
                className="grid h-44 place-items-center border border-border-subtle bg-surface p-6 text-center"
              >
                <p className="text-sm text-secondary">
                  Scroll-scrubbed lateral drift (reversible on upward scroll)
                </p>
              </ScrollScrub>
            </div>
            <VelocityMarquee
              items={[
                { id: "lab-1", label: "KINETIC TYPE" },
                { id: "lab-2", label: "SCROLLTRIGGER" },
                { id: "lab-3", label: "SVG DRAWING" },
                { id: "lab-4", label: "VELOCITY RESPONSE" },
              ]}
              containerClassName="overflow-hidden border-y border-border-accent bg-background py-4"
              trackClassName="intro-marquee-track"
              itemClassName="intro-marquee-item text-xl"
            />
            <StickyStorytelling
              aside={
                <div className="border border-border-subtle p-4">
                  <p className="eyebrow">Sticky storytelling aside</p>
                  <p className="mt-2 text-sm text-secondary">
                    Remains pinned via CSS sticky on desktop while steps read on
                    the right.
                  </p>
                </div>
              }
            >
              <div className="grid gap-3">
                {["01 · Discovery", "02 · Architecture", "03 · Launch"].map(
                  (step) => (
                    <div
                      key={step}
                      className="border border-border-subtle bg-surface p-4 text-sm text-primary"
                    >
                      {step}
                    </div>
                  ),
                )}
              </div>
            </StickyStorytelling>
          </section>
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
            <MotionPreview quality="reduced">
              <div className="motion-lab-card" data-static-reduced-preview>
                <p className="eyebrow">Static reduced-motion fallback</p>
                <p className="mt-2 text-secondary">
                  Reduced motion renders reveal content immediately without
                  ScrollTrigger transforms.
                </p>
                <div className="motion-lab-scrub-track mt-4" aria-hidden="true">
                  <span data-static="true" />
                </div>
              </div>
            </MotionPreview>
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
            <div id="lab-mask" className="mt-8">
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
