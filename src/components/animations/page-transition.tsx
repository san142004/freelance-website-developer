"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/animations/gsap";
import { routeMotion } from "@/lib/animations/animation-config";
import { motionTokens } from "@/lib/animations/motion-tokens";
import type { RouteTransition } from "@/lib/animations/transition-manager";
import { TransitionCurtain } from "./transition-curtain";

export function PageTransition({
  transition,
  quality,
  covered,
  revealed,
}: {
  transition: RouteTransition;
  quality: "full" | "balanced";
  covered: (id: number) => void;
  revealed: (id: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { phase, id } = transition;
  useEffect(() => {
    const element = ref.current;
    if (!element || phase === "navigating") return;
    const exiting = phase === "exiting";
    const complete = () => (exiting ? covered(id) : revealed(id));
    try {
      const tween = gsap.fromTo(
        element,
        { y: 0, yPercent: exiting ? 100 : 0 },
        {
          y: 0,
          yPercent: exiting ? 0 : -100,
          duration: exiting
            ? routeMotion[quality].exit
            : routeMotion[quality].enter,
          ease: motionTokens.ease.interface,
          onComplete: complete,
          overwrite: true,
        },
      );
      return () => {
        tween.kill();
      };
    } catch {
      complete();
    }
  }, [phase, id, quality, covered, revealed]);
  return (
    <TransitionCurtain element={ref} label={transition.label} phase={phase} />
  );
}
