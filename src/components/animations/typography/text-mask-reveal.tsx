"use client";

import type { ElementType, ReactNode } from "react";
import { useRef } from "react";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { gsap, SplitText, useGSAP } from "@/lib/animations/gsap";
import { scrollConfig } from "@/lib/animations/scroll-config";
import {
  getTypographyTiming,
  typographyMotion,
  type TypographyUnit,
} from "@/lib/animations/typography-motion";

export type TextMaskRevealProps = {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  id?: string;
  type?: TypographyUnit;
  reveal?: "entrance" | "scroll";
  masked?: boolean;
  once?: boolean;
  duration?: number;
  stagger?: number;
  delay?: number;
  start?: string;
  className?: string;
};

export function TextMaskReveal({
  children,
  as: Tag = "p",
  id,
  type = "lines",
  reveal = "scroll",
  masked,
  once = true,
  duration,
  stagger,
  delay = 0,
  start = scrollConfig.textMask.start,
  className,
}: TextMaskRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const quality = useMotionQuality();
  const useMask = masked ?? type === "lines";
  const timing = getTypographyTiming(type, quality);
  const effectiveDuration = duration ?? timing.duration;
  const effectiveStagger = stagger ?? timing.stagger;

  useGSAP(
    () => {
      const target = ref.current;
      if (!target || quality === "minimal" || quality === "reduced") return;

      let split: SplitText | undefined;
      let animation: gsap.core.Tween | undefined;

      try {
        split = SplitText.create(target, {
          type,
          tag: "span",
          aria: "none",
          mask: useMask && quality === "full" ? type : undefined,
          autoSplit: type === "lines",
          linesClass: "text-reveal-line",
          wordsClass: "text-reveal-word",
          charsClass: "text-reveal-char",
          onSplit(splitText) {
            const parts =
              type === "lines"
                ? splitText.lines
                : type === "chars"
                  ? splitText.chars
                  : splitText.words;
            if (!parts.length) return;

            const yOffset =
              type === "lines" && useMask && quality === "full"
                ? typographyMotion.offsets.linesYPercent
                : type === "lines"
                  ? 18
                  : type === "chars"
                    ? typographyMotion.offsets.charsY
                    : typographyMotion.offsets.wordsY;

            const fromVars: gsap.TweenVars =
              type === "lines" && useMask && quality === "full"
                ? {
                    yPercent: yOffset,
                    opacity: 0.25,
                  }
                : {
                    y: yOffset,
                    opacity: type === "chars" ? 0.15 : 0.35,
                  };

            animation = gsap.from(parts, {
              ...fromVars,
              duration: effectiveDuration,
              stagger: effectiveStagger,
              delay,
              ease: timing.ease,
              immediateRender: reveal === "entrance",
              clearProps: once ? "transform,opacity" : undefined,
              scrollTrigger:
                reveal === "scroll"
                  ? {
                      trigger: target,
                      start,
                      once,
                      toggleActions: once
                        ? "play none none none"
                        : "play none none reverse",
                    }
                  : undefined,
            });
            return animation;
          },
        });
      } catch (error) {
        animation?.kill();
        split?.revert();
        if (process.env.NODE_ENV !== "production") {
          console.error("TextMaskReveal failed; keeping static.", error);
        }
      }

      return () => {
        animation?.scrollTrigger?.kill();
        animation?.kill();
        split?.revert();
      };
    },
    {
      scope: ref,
      dependencies: [
        quality,
        type,
        reveal,
        useMask,
        once,
        effectiveDuration,
        effectiveStagger,
        delay,
        start,
        children,
      ],
      revertOnUpdate: true,
    },
  );

  const Component = Tag as ElementType;
  return (
    <Component
      ref={ref}
      id={id}
      className={className}
      data-text-mask-reveal={type}
      data-masked={useMask && quality === "full" ? "true" : undefined}
    >
      {children}
    </Component>
  );
}
