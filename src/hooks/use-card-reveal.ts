"use client";

import type { RefObject } from "react";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { motionTokens } from "@/lib/animations/motion-tokens";

export function useCardReveal(rootRef: RefObject<HTMLElement | null>) {
  const quality = useMotionQuality();

  useGSAP(
    () => {
      const root = rootRef.current;
      if (
        !root ||
        quality === "minimal" ||
        quality === "reduced" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;

      const cards = root.matches("[data-card]")
        ? [root]
        : Array.from(root.querySelectorAll<HTMLElement>("[data-card]"));

      cards.forEach((card, index) => {
        if (card.hasAttribute("data-card-motion-managed")) return;
        const kind = card.dataset.card;
        const isProject = kind === "project";
        const isService = kind === "service";

        gsap.from(card, {
          x: isService && quality === "full" ? -14 : 0,
          y: isProject ? 28 : isService ? 8 : 20,
          scale: isProject || isService ? 0.99 : 0.985,
          opacity: 0.56,
          delay: index > 0 && isService ? Math.min(0.18, index * 0.03) : 0,
          duration: isProject
            ? 0.82
            : isService
              ? motionTokens.duration.cardReveal
              : 0.64,
          ease: motionTokens.ease.entrance,
          immediateRender: false,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            once: true,
          },
        });
      });
    },
    { scope: rootRef, dependencies: [quality], revertOnUpdate: true },
  );
}
