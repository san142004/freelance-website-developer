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
  normalizeScrollProgress,
  publishScroll,
  resetScrollSample,
  subscribeToScroll,
} from "@/lib/animations/scroll-coordinator";
import { motionConfig } from "@/lib/animations/motion-config";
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
});
