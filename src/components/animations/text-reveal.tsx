"use client";
import type { ElementType, ReactNode } from "react";
import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/animations/gsap";
import { motionTokens } from "@/lib/animations/motion-tokens";
import { useMotionQuality } from "@/hooks/use-motion-quality";

type TextRevealProps = {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "p";
  type?: "lines" | "words" | "chars";
  reveal?: "entrance" | "scroll";
  once?: boolean;
  duration?: number;
  stagger?: number;
  delay?: number;
  className?: string;
};

export function TextReveal({
  children,
  as: Tag = "p",
  type = "words",
  reveal = "entrance",
  once = true,
  duration = motionTokens.duration.reveal,
  stagger = motionTokens.stagger.text,
  delay = 0,
  className,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const quality = useMotionQuality();
  useGSAP(
    () => {
      const target = ref.current;
      if (!target || quality === "minimal" || quality === "reduced") return;
      let split: SplitText | undefined;
      try {
        split = SplitText.create(target, {
          type,
          autoSplit: type === "lines",
          mask: type === "lines" ? "lines" : undefined,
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
            return gsap.from(parts, {
              yPercent: type === "lines" ? 92 : 26,
              opacity: type === "lines" ? 0.7 : 0.45,
              duration,
              stagger,
              delay,
              ease: motionTokens.ease.entrance,
              immediateRender: reveal === "entrance",
              scrollTrigger:
                reveal === "scroll"
                  ? {
                      trigger: target,
                      start: "top 87%",
                      once,
                      toggleActions: once
                        ? "play none none none"
                        : "play none none reverse",
                    }
                  : undefined,
            });
          },
        });
      } catch {
        split?.revert();
      }
      return () => split?.revert();
    },
    {
      scope: ref,
      dependencies: [
        quality,
        type,
        reveal,
        once,
        duration,
        stagger,
        delay,
        children,
      ],
      revertOnUpdate: true,
    },
  );
  const Component = Tag as ElementType;
  return (
    <Component ref={ref} className={className}>
      {children}
    </Component>
  );
}
