"use client";

import type { RefObject } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { gsap, useGSAP } from "@/lib/animations/gsap";

export function useCardReveal(rootRef: RefObject<HTMLElement | null>) {
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const root = rootRef.current;
      if (
        !root ||
        reducedMotion ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;

      const cards = root.matches("[data-card]")
        ? [root]
        : Array.from(root.querySelectorAll<HTMLElement>("[data-card]"));

      cards.forEach((card) => {
        if (card.hasAttribute("data-card-motion-managed")) return;
        gsap.from(card, {
          y: card.dataset.card === "project" ? 28 : 20,
          scale: 0.985,
          opacity: 0.62,
          duration: card.dataset.card === "project" ? 0.82 : 0.64,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            once: true,
          },
        });
      });
    },
    { scope: rootRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );
}
