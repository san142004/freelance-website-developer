"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

const registeredPlugins = ["ScrollTrigger", "SplitText", "useGSAP"] as const;
let gsapRegistered = false;

export const scrollTriggerConventions = {
  revealStart: "top 85%",
  once: true,
} as const;

export function ensureGsapRegistered() {
  if (typeof window === "undefined") return false;
  if (!gsapRegistered) {
    gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
    ScrollTrigger.config({ ignoreMobileResize: true });
    gsapRegistered = true;
  }
  return gsapRegistered;
}

export function isGsapRegistered() {
  return gsapRegistered;
}

export function getRegisteredGsapPlugins() {
  return registeredPlugins;
}

ensureGsapRegistered();

export { gsap, ScrollTrigger, SplitText, useGSAP };
