"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { gsap, SplitText, useGSAP } from "@/lib/animations/gsap";
import {
  getScrubSmoothing,
  scrollConfig,
} from "@/lib/animations/scroll-config";
import { typographyMotion } from "@/lib/animations/typography-motion";
import { cn } from "@/lib/utils";

export function ScrollTextHighlight({
  children,
  className,
  start = scrollConfig.highlight.start,
  end = scrollConfig.highlight.end,
}: {
  children: ReactNode;
  className?: string;
  start?: string;
  end?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const quality = useMotionQuality();

  useGSAP(
    () => {
      const target = ref.current;
      const smooth = getScrubSmoothing(quality);
      if (
        !target ||
        smooth === false ||
        quality === "minimal" ||
        quality === "reduced"
      )
        return;

      let split: SplitText | undefined;
      let tween: gsap.core.Tween | undefined;

      try {
        split = SplitText.create(target, {
          type: "words",
          tag: "span",
          aria: "none",
          wordsClass: "scroll-highlight-word",
          onSplit(splitText) {
            if (!splitText.words.length) return;
            tween = gsap.fromTo(
              splitText.words,
              {
                color: typographyMotion.highlightColors.rest,
              },
              {
                color: typographyMotion.highlightColors.active,
                stagger: 0.04,
                ease: "none",
                scrollTrigger: {
                  trigger: target,
                  start,
                  end,
                  scrub: smooth,
                  invalidateOnRefresh: true,
                },
              },
            );
            return tween;
          },
        });
      } catch {
        tween?.kill();
        split?.revert();
      }

      return () => {
        tween?.scrollTrigger?.kill();
        tween?.kill();
        split?.revert();
      };
    },
    {
      scope: ref,
      dependencies: [quality, start, end, children],
      revertOnUpdate: true,
    },
  );

  return (
    <p
      ref={ref}
      data-scroll-text-highlight
      className={cn("text-body-large text-primary", className)}
    >
      {children}
    </p>
  );
}
