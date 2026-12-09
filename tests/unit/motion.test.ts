import { describe, expect, it, vi } from "vitest";
import {
  getRouteDestination,
  nextTransitionPhase,
} from "@/lib/animations/transition-manager";
import { selectMotionQuality } from "@/lib/animations/animation-config";
import {
  clampScrollVelocity,
  connectScrollSurface,
  getScrollSample,
  getSectionScrollProgress,
  normalizeScrollProgress,
  publishScroll,
  resetScrollSample,
  subscribeToScroll,
} from "@/lib/animations/scroll-coordinator";
import { getMotionConfig, motionConfig } from "@/lib/animations/motion-config";
import { motionTokens } from "@/lib/animations/motion-tokens";
import {
  getRegisteredGsapPlugins,
  isGsapRegistered,
} from "@/lib/animations/gsap";
import {
  getMotionPreferenceSnapshot,
  MOTION_PREFERENCE_STORAGE_KEY,
  setMotionPreference,
  subscribeToMotionPreference,
} from "@/lib/animations/motion-preference";
import {
  acquireScrollLock,
  getScrollLockCount,
} from "@/lib/animations/scroll-lock";
import {
  getIntroDiagnostics,
  isIntroEligible,
  resetIntroDiagnostics,
  subscribeToIntroDiagnostics,
  transitionIntroState,
  updateIntroDiagnostics,
} from "@/lib/animations/intro-controller";
import { normalizePointerCoordinates } from "@/hooks/use-smoothed-pointer";
import {
  getLiquidGoldConfig,
  liquidGoldDefaults,
  normalizeVelocityForShader,
} from "@/shaders/liquid-gold/shader-config";
import { createLiquidGoldUniforms } from "@/shaders/liquid-gold/uniforms";
import {
  getCardPresetConfig,
  getRevealPresetVars,
} from "@/lib/animations/reveal-presets";
import {
  clampVelocityOffset,
  clampVelocitySkew,
  getScrubSmoothing,
  normalizeScrollVelocity,
} from "@/lib/animations/scroll-config";
import { getTypographyTiming } from "@/lib/animations/typography-motion";

describe("route motion rules", () => {
  const here = new URL("https://portfolio.example.test/projects?category=all");
  it("keeps native destinations and same-path query or hash updates outside the curtain", () => {
    for (const href of [
      "/projects",
      "/projects?category=apps",
      "#top",
      "https://other.example.test/projects",
      "mailto:a@example.test",
      "tel:123",
      "javascript:alert(1)",
      "http://[",
    ]) {
      expect(getRouteDestination(href, here), href).toBeUndefined();
    }
    expect(getRouteDestination("/contact?package=starter#form", here)).toEqual({
      href: "/contact?package=starter#form",
      pathname: "/contact",
      label: "Contact",
    });
  });
  it("orders route commits and supports recovery from any active phase", () => {
    expect(nextTransitionPhase("exiting", "committed")).toBe("exiting");
    expect(nextTransitionPhase("exiting", "covered")).toBe("navigating");
    expect(nextTransitionPhase("navigating", "committed")).toBe("entering");
    expect(nextTransitionPhase("entering", "revealed")).toBeNull();
    for (const phase of ["exiting", "navigating", "entering"] as const)
      expect(nextTransitionPhase(phase, "aborted")).toBeNull();
  });
  it("gives reduced motion priority and derives all motion tiers", () => {
    expect(selectMotionQuality(true, true, true)).toBe("reduced");
    expect(selectMotionQuality(false, true, true)).toBe("full");
    expect(selectMotionQuality(false, false, true)).toBe("balanced");
    expect(selectMotionQuality(false, false, false)).toBe("minimal");
  });
  it("configures responsive motion without enabling smooth scrolling in reduced tiers", () => {
    expect(motionConfig.full.smoothScroll).toBe(true);
    expect(motionConfig.balanced.smoothScroll).toBe(true);
    expect(motionConfig.minimal.smoothScroll).toBe(false);
    expect(motionConfig.reduced.reveal.duration).toBe(0);
  });
  it("normalizes scroll progress and clamps unusable input", () => {
    expect(normalizeScrollProgress(50, 100)).toBe(0.5);
    expect(normalizeScrollProgress(150, 100)).toBe(1);
    expect(normalizeScrollProgress(-5, 100)).toBe(0);
    expect(normalizeScrollProgress(50, 0)).toBe(0);
    expect(normalizeScrollProgress(Number.NaN, 100)).toBe(0);
    expect(clampScrollVelocity(5000)).toBe(2400);
    expect(clampScrollVelocity(-5000)).toBe(-2400);
    expect(clampScrollVelocity(Number.NaN)).toBe(0);
  });
  it("publishes a normalized scroll sample and cleans up its decoration signal", () => {
    const root = document.createElement("div");
    const dispose = connectScrollSurface(root);
    resetScrollSample(0, 240);
    publishScroll(120, 1200, 240);
    expect(getScrollSample()).toEqual({
      position: 120,
      totalDistance: 240,
      progress: 0.5,
      velocity: 420,
      direction: "down",
      isScrolling: true,
    });
    expect(root.style.getPropertyValue("--motion-scroll-tilt")).toBe("0.175");
    dispose();
    expect(root.style.getPropertyValue("--motion-scroll-tilt")).toBe("");
    expect(getScrollSample().direction).toBe("idle");
  });
  it("preserves direction inside the dead zone and notifies only active subscribers", () => {
    const listener = vi.fn();
    const unsubscribe = subscribeToScroll(listener);
    resetScrollSample(100, 300);
    publishScroll(110, 900, 300);
    publishScroll(111, -900, 300);
    expect(getScrollSample().direction).toBe("down");
    expect(listener).toHaveBeenCalledTimes(3);
    unsubscribe();
    listener.mockClear();
    publishScroll(120, 900, 300);
    expect(listener).not.toHaveBeenCalled();
    resetScrollSample();
  });
  it("persists motion preferences and responds to cross-tab updates", () => {
    window.localStorage.removeItem(MOTION_PREFERENCE_STORAGE_KEY);
    setMotionPreference("standard");
    const listener = vi.fn();
    const unsubscribe = subscribeToMotionPreference(listener);

    setMotionPreference("off");
    expect(getMotionPreferenceSnapshot()).toBe("off");
    expect(window.localStorage.getItem(MOTION_PREFERENCE_STORAGE_KEY)).toBe(
      "off",
    );

    window.dispatchEvent(
      new StorageEvent("storage", {
        key: MOTION_PREFERENCE_STORAGE_KEY,
        newValue: "reduced",
      }),
    );
    expect(getMotionPreferenceSnapshot()).toBe("reduced");
    expect(listener).toHaveBeenCalledTimes(2);

    unsubscribe();
    setMotionPreference("standard");
    window.localStorage.removeItem(MOTION_PREFERENCE_STORAGE_KEY);
  });
  it("keeps the document locked until every scroll-lock owner releases", () => {
    document.body.style.overflow = "clip";
    const releaseMenu = acquireScrollLock();
    const releaseIntro = acquireScrollLock();
    expect(document.body.style.overflow).toBe("hidden");
    expect(getScrollLockCount()).toBe(2);

    releaseMenu();
    expect(document.body.style.overflow).toBe("hidden");
    expect(getScrollLockCount()).toBe(1);

    releaseIntro();
    releaseIntro();
    expect(document.body.style.overflow).toBe("clip");
    expect(getScrollLockCount()).toBe(0);
    document.body.style.overflow = "";
  });

  it("exposes centralized GSAP registration, motion tokens, and tier defaults", () => {
    expect(isGsapRegistered()).toBe(true);
    expect(getRegisteredGsapPlugins()).toEqual([
      "ScrollTrigger",
      "SplitText",
      "useGSAP",
    ]);
    expect(motionTokens.distance.standard).toBe(24);
    expect(motionTokens.tilt.maxDegrees).toBeLessThanOrEqual(5);
    expect(getMotionConfig("full")).toMatchObject({
      smoothScroll: true,
      parallax: true,
      magnetic: true,
      webglQuality: "high",
      continuousEffects: true,
      scrubIntensity: 1,
    });
    expect(getMotionConfig("reduced")).toMatchObject({
      smoothScroll: false,
      parallax: false,
      magnetic: false,
      webglQuality: "static",
      continuousEffects: false,
      scrubIntensity: 0,
    });
  });

  it("computes bounded section scroll progress safely", () => {
    const section = document.createElement("section");
    vi.spyOn(section, "getBoundingClientRect").mockReturnValue({
      top: 400,
      height: 400,
      bottom: 800,
      left: 0,
      right: 1000,
      width: 1000,
      x: 0,
      y: 400,
      toJSON: () => ({}),
    });
    expect(getSectionScrollProgress(section, 800)).toBeCloseTo(400 / 1200);
    expect(getSectionScrollProgress(section, 0)).toBe(0);
    expect(getSectionScrollProgress(section, Number.NaN)).toBe(0);
  });

  it("keeps in-memory motion preference working when localStorage throws", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const setItem = vi
      .spyOn(window.localStorage, "setItem")
      .mockImplementation(() => {
        throw new Error("QuotaExceededError");
      });
    setMotionPreference("reduced");
    expect(getMotionPreferenceSnapshot()).toBe("reduced");
    setMotionPreference("standard");
    setItem.mockRestore();
    warn.mockRestore();
  });

  it("evaluates cinematic intro eligibility across load, reload, back-forward, and reduced motion", () => {
    expect(
      isIntroEligible({
        reducedMotion: false,
        motionPreference: "standard",
        navigationType: "navigate",
        seenInSession: false,
      }),
    ).toBe(true);
    expect(
      isIntroEligible({
        reducedMotion: false,
        motionPreference: "standard",
        navigationType: "reload",
        seenInSession: true,
      }),
    ).toBe(true);
    expect(
      isIntroEligible({
        reducedMotion: false,
        motionPreference: "standard",
        navigationType: "back_forward",
        seenInSession: true,
      }),
    ).toBe(false);
    expect(
      isIntroEligible({
        reducedMotion: true,
        motionPreference: "standard",
        navigationType: "reload",
        seenInSession: false,
      }),
    ).toBe(false);
    expect(
      isIntroEligible({
        reducedMotion: false,
        motionPreference: "reduced",
        navigationType: "navigate",
        seenInSession: false,
      }),
    ).toBe(false);
    expect(
      isIntroEligible({
        reducedMotion: false,
        motionPreference: "standard",
        navigationType: "navigate",
        seenInSession: true,
        replay: true,
      }),
    ).toBe(true);
  });

  it("enforces idempotent intro lifecycle transitions and bounded diagnostics", () => {
    resetIntroDiagnostics();
    const listener = vi.fn();
    const unsubscribe = subscribeToIntroDiagnostics(listener);

    expect(transitionIntroState("idle", "playing")).toBe("playing");
    expect(transitionIntroState("completed", "interrupted")).toBe("completed");

    updateIntroDiagnostics({
      state: "playing",
      progress: 1.5,
      durationMs: 420.4,
      overlayActive: true,
      scrollLockOwned: true,
    });
    expect(getIntroDiagnostics()).toEqual({
      state: "playing",
      progress: 1,
      durationMs: 420,
      overlayActive: true,
      scrollLockOwned: true,
    });

    updateIntroDiagnostics({ state: "completed", overlayActive: false });
    updateIntroDiagnostics({ state: "failed" });
    expect(getIntroDiagnostics().state).toBe("completed");
    expect(listener).toHaveBeenCalledTimes(3);

    unsubscribe();
    resetIntroDiagnostics();
  });

  it("normalizes pointer coordinates and clamps velocity for the liquid gold shader", () => {
    const bounds = { left: 100, top: 50, width: 800, height: 400 };
    expect(normalizePointerCoordinates(500, 250, bounds)).toEqual({
      x: 0.5,
      y: 0.5,
    });
    expect(normalizePointerCoordinates(100, 50, bounds)).toEqual({
      x: 0,
      y: 1,
    });
    expect(normalizePointerCoordinates(1200, 600, bounds)).toEqual({
      x: 1,
      y: 0,
    });
    expect(
      normalizePointerCoordinates(Number.NaN, 100, {
        left: 0,
        top: 0,
        width: 0,
        height: 0,
      }),
    ).toEqual({
      x: liquidGoldDefaults.restingPointer[0],
      y: liquidGoldDefaults.restingPointer[1],
    });

    expect(normalizeVelocityForShader(0)).toBe(0);
    expect(normalizeVelocityForShader(1800)).toBe(1);
    expect(normalizeVelocityForShader(-5000)).toBe(-1);
    expect(normalizeVelocityForShader(Number.POSITIVE_INFINITY)).toBe(0);
  });

  it("configures liquid gold shader tiers and uniforms consistently", () => {
    expect(getLiquidGoldConfig("high")).toMatchObject({
      waveLayers: 3,
      dprCap: 1.5,
      particleDensity: 1,
    });
    expect(getLiquidGoldConfig("low")).toMatchObject({
      waveLayers: 1,
      dprCap: 1,
    });
    expect(getLiquidGoldConfig("static")).toMatchObject({
      waveAmplitude: 0,
      speed: 0,
      particleDensity: 0,
    });

    const highUniforms = createLiquidGoldUniforms({ quality: "high" });
    expect(highUniforms.uQuality.value).toBe(3);
    expect(highUniforms.uMotionEnabled.value).toBe(1);
    expect(highUniforms.uColorGold.value.x).toBeCloseTo(0.788, 3);

    const suppressedUniforms = createLiquidGoldUniforms({
      quality: "static",
      liquidEnabled: false,
      particlesEnabled: false,
      spotlightEnabled: false,
    });
    expect(suppressedUniforms.uMotionEnabled.value).toBe(0);
    expect(suppressedUniforms.uWaveAmplitude.value).toBe(0);
    expect(suppressedUniforms.uIntensity.value).toBe(0);
    expect(suppressedUniforms.uParticleDensity.value).toBe(0);
    expect(suppressedUniforms.uSpotlight.value).toBe(0);
  });

  it("computes Phase A4 reveal presets, velocity bounds, scrub smoothing, and typography timings", () => {
    expect(getRevealPresetVars("horizontal-left", "full", 24)).toMatchObject({
      x: 26,
      opacity: 0,
    });
    expect(getRevealPresetVars("mask", "balanced")).toMatchObject({
      clipPath: "inset(0 0 100% 0)",
    });
    expect(getCardPresetConfig("tech", "full").stagger).toBe(0.04);
    expect(getCardPresetConfig("project", "full").y).toBe(28);

    expect(normalizeScrollVelocity(4000)).toBe(1);
    expect(normalizeScrollVelocity(Number.NaN)).toBe(0);
    expect(clampVelocitySkew(2000)).toBeCloseTo(1.8, 3);
    expect(clampVelocityOffset(-2000)).toBeCloseTo(-26, 3);

    expect(getScrubSmoothing("full")).toBe(0.65);
    expect(getScrubSmoothing("minimal")).toBe(false);
    expect(getScrubSmoothing("reduced")).toBe(false);

    expect(getTypographyTiming("lines", "full")).toMatchObject({
      duration: 0.82,
      stagger: 0.09,
    });
    expect(getTypographyTiming("chars", "balanced").duration).toBeLessThan(
      0.48,
    );
  });
});
