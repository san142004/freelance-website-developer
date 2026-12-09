"use client";

import { gsap, SplitText } from "@/lib/animations/gsap";
import { motionTokens } from "@/lib/animations/motion-tokens";

export type IntroTimingMode = "auto" | "desktop" | "mobile";
export type IntroPreviewStage =
  "full" | "monogram" | "metallic" | "name" | "line" | "curtain";

export type IntroTimelineOptions = {
  root: HTMLElement;
  compact: boolean;
  previewStage?: IntroPreviewStage;
  onReveal: () => void;
  onProgress?: (progress: number) => void;
  onComplete: () => void;
};

export type IntroTimelineHandle = {
  timeline: gsap.core.Timeline;
  cleanup: () => void;
};

export function createIntroTimeline({
  root,
  compact,
  previewStage = "full",
  onReveal,
  onProgress,
  onComplete,
}: IntroTimelineOptions): IntroTimelineHandle {
  const scale = compact ? 0.65 : 1;
  let split: SplitText | undefined;

  const timeline = gsap.timeline({
    defaults: { ease: motionTokens.ease.entrance },
    onUpdate: () => onProgress?.(timeline.progress()),
    onComplete,
  });

  const monogram = root.querySelector("[data-intro-monogram]");
  const letterPaths = root.querySelectorAll("[data-monogram-letter]");
  const monogramFrame = root.querySelector("[data-monogram-frame]");
  const orbital = root.querySelector("[data-intro-orbital]");
  const orbitalArc = root.querySelector("[data-intro-orbital-arc]");
  const sweep = root.querySelector("[data-intro-sweep]");
  const nameTarget = root.querySelector<HTMLElement>("[data-intro-name]");
  const roleTarget = root.querySelector("[data-intro-role]");
  const mottoTarget = root.querySelector("[data-intro-motto]");
  const lineTarget = root.querySelector("[data-intro-line]");
  const contentTarget = root.querySelector("[data-preloader-content]");

  timeline.addLabel("intro-start", 0);

  if (previewStage === "curtain") {
    timeline
      .addLabel("curtain-exit", 0)
      .to(
        contentTarget ?? root,
        { opacity: 0, y: -12, duration: 0.22 * scale },
        "curtain-exit",
      )
      .to(
        root,
        { yPercent: -100, duration: 0.62 * scale, ease: "power3.inOut" },
        0.12 * scale,
      )
      .addLabel("hero-enter", 0.24 * scale)
      .call(onReveal, [], "hero-enter")
      .addLabel("interactive-ready", 0.74 * scale)
      .addLabel("intro-complete", 0.76 * scale);
    return {
      timeline,
      cleanup: () => {
        timeline.kill();
      },
    };
  }

  timeline.addLabel("logo-reveal", 0);
  if (monogram) {
    timeline.from(
      monogram,
      {
        opacity: 0,
        scale: compact ? 0.9 : 0.85,
        y: compact ? 10 : 14,
        duration: 0.62 * scale,
      },
      "logo-reveal",
    );
  }
  if (letterPaths.length) {
    timeline.fromTo(
      letterPaths,
      { strokeDasharray: 1, strokeDashoffset: 1 },
      {
        strokeDashoffset: 0,
        duration: 0.68 * scale,
        stagger: 0.1 * scale,
        ease: "power2.out",
      },
      "logo-reveal",
    );
  }
  if (monogramFrame) {
    timeline.from(
      monogramFrame,
      { opacity: 0, scale: 0.96, duration: 0.55 * scale },
      0.06 * scale,
    );
  }
  if (orbital && !compact) {
    timeline.from(
      orbital,
      {
        opacity: 0,
        scale: 0.88,
        rotation: -14,
        duration: 0.75 * scale,
      },
      0.05 * scale,
    );
  }
  if (orbitalArc && !compact) {
    timeline.fromTo(
      orbitalArc,
      { strokeDasharray: 1, strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: 0.8 * scale, ease: "power2.out" },
      0.08 * scale,
    );
  }

  if (previewStage === "monogram") {
    timeline.to({}, { duration: 0.35 * scale }).call(onReveal);
    return {
      timeline,
      cleanup: () => {
        timeline.kill();
      },
    };
  }

  timeline.addLabel("metallic-sweep", 0.25 * scale);
  if (sweep) {
    timeline.fromTo(
      sweep,
      { xPercent: -120, opacity: 0 },
      {
        xPercent: 145,
        opacity: 1,
        duration: 0.82 * scale,
        ease: "power2.inOut",
      },
      "metallic-sweep",
    );
  }

  if (previewStage === "metallic") {
    timeline.to({}, { duration: 0.35 * scale }).call(onReveal);
    return {
      timeline,
      cleanup: () => {
        timeline.kill();
      },
    };
  }

  timeline.addLabel("name-reveal", 0.38 * scale);
  if (nameTarget) {
    let animatedSplit = false;
    if (!compact) {
      try {
        split = SplitText.create(nameTarget, {
          type: "words,chars",
          tag: "span",
        });
        const chars = split.chars.length ? split.chars : split.words;
        if (chars.length) {
          timeline.from(
            chars,
            {
              opacity: 0,
              y: 12,
              stagger: 0.024 * scale,
              duration: 0.45 * scale,
            },
            "name-reveal",
          );
          animatedSplit = true;
        }
      } catch {
        split?.revert();
        split = undefined;
      }
    }
    if (!animatedSplit) {
      timeline.from(
        nameTarget,
        { opacity: 0, y: 12, duration: 0.48 * scale },
        "name-reveal",
      );
    }
  }

  if (previewStage === "name") {
    timeline.to({}, { duration: 0.35 * scale }).call(onReveal);
    return {
      timeline,
      cleanup: () => {
        timeline.kill();
        split?.revert();
      },
    };
  }

  if (lineTarget) {
    timeline.from(
      lineTarget,
      {
        scaleX: 0,
        duration: 0.72 * scale,
        ease: motionTokens.ease.interface,
      },
      0.48 * scale,
    );
  }
  if (roleTarget) {
    timeline.from(
      roleTarget,
      { opacity: 0, y: 8, duration: 0.44 * scale },
      0.56 * scale,
    );
  }
  if (mottoTarget && !compact) {
    timeline.from(
      mottoTarget,
      { opacity: 0, y: 6, duration: 0.4 * scale },
      0.68 * scale,
    );
  }

  if (previewStage === "line") {
    timeline.to({}, { duration: 0.35 * scale }).call(onReveal);
    return {
      timeline,
      cleanup: () => {
        timeline.kill();
        split?.revert();
      },
    };
  }

  timeline.addLabel("curtain-exit", 1.18 * scale);
  if (contentTarget) {
    timeline.to(
      contentTarget,
      { opacity: 0, y: -12, duration: 0.24 * scale, ease: "power2.in" },
      "curtain-exit",
    );
  }
  timeline
    .to(
      root,
      { yPercent: -100, duration: 0.62 * scale, ease: "power3.inOut" },
      1.28 * scale,
    )
    .addLabel("hero-enter", 1.44 * scale)
    .call(onReveal, [], "hero-enter")
    .addLabel("interactive-ready", 1.9 * scale)
    .addLabel("intro-complete", 2.0 * scale);

  return {
    timeline,
    cleanup: () => {
      timeline.kill();
      split?.revert();
    },
  };
}
