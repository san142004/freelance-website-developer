import { describe, expect, it } from "vitest";
import {
  getRouteDestination,
  nextTransitionPhase,
} from "@/lib/animations/transition-manager";
import { selectMotionQuality } from "@/lib/animations/animation-config";
import {
  connectScrollSurface,
  getScrollSample,
  publishScroll,
} from "@/lib/animations/scroll-coordinator";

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
  it("publishes a bounded decoration signal and removes it when disconnected", () => {
    const root = document.createElement("div");
    const dispose = connectScrollSurface(root);
    publishScroll(120, -90);
    expect(getScrollSample()).toEqual({
      position: 120,
      velocity: -90,
      direction: -1,
    });
    expect(root.style.getPropertyValue("--motion-scroll-tilt")).toBe("-1");
    dispose();
    expect(root.style.getPropertyValue("--motion-scroll-tilt")).toBe("");
    expect(getScrollSample().direction).toBe(0);
  });
});
