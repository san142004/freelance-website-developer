"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@/lib/animations/gsap";
import { useMotionSettings } from "@/components/providers/motion-provider";
import { acquireScrollLock } from "@/lib/animations/scroll-lock";
import {
  dispatchIntroReady,
  getDocumentNavigationType,
  INTRO_FAILSAFE_MS,
  isIntroEligible,
  markIntroSessionSeen,
  readIntroSessionSeen,
  updateIntroDiagnostics,
} from "@/lib/animations/intro-controller";
import { IntroCurtain } from "@/components/animations/intro/intro-curtain";
import { IntroGoldLine } from "@/components/animations/intro/intro-gold-line";
import { IntroMonogram } from "@/components/animations/intro/intro-monogram";
import { IntroName } from "@/components/animations/intro/intro-name";
import {
  createIntroTimeline,
  type IntroPreviewStage,
  type IntroTimingMode,
} from "@/components/animations/intro/intro-timeline";

export type CinematicIntroProps = {
  onComplete?: () => void;
  replay?: boolean;
  previewStage?: IntroPreviewStage;
  timingMode?: IntroTimingMode;
  simulateFailure?: boolean;
  simulateInterruption?: boolean;
};

export function CinematicIntro({
  onComplete,
  replay = false,
  previewStage = "full",
  timingMode = "auto",
  simulateFailure = false,
  simulateInterruption = false,
}: CinematicIntroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const finished = useRef(false);
  const revealed = useRef(false);
  const { reducedMotion, motionPreference } = useMotionSettings();

  useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted && !finished.current) {
        finished.current = true;
        setVisible(false);
        updateIntroDiagnostics({
          state: "skipped",
          overlayActive: false,
          scrollLockOwned: false,
        });
        dispatchIntroReady();
        onComplete?.();
      }
    };
    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, [onComplete]);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || finished.current) return;

      const startedAt = performance.now();
      let releaseScrollLock: (() => void) | undefined;
      let timelineCleanup: (() => void) | undefined;
      const timers = { deadline: 0, interrupt: 0 };

      const markRevealing = () => {
        if (revealed.current) return;
        revealed.current = true;
        root.dataset.introComplete = "true";
        updateIntroDiagnostics({ state: "revealing" });
        dispatchIntroReady();
      };

      const finish = (
        terminalState: "completed" | "skipped" | "interrupted" | "failed",
      ) => {
        if (finished.current) return;
        finished.current = true;
        window.clearTimeout(timers.deadline);
        window.clearTimeout(timers.interrupt);
        timelineCleanup?.();
        timelineCleanup = undefined;
        markIntroSessionSeen();
        releaseScrollLock?.();
        releaseScrollLock = undefined;
        markRevealing();
        setVisible(false);
        updateIntroDiagnostics({
          state: terminalState,
          progress: terminalState === "completed" ? 1 : undefined,
          durationMs: Math.round(performance.now() - startedAt),
          overlayActive: false,
          scrollLockOwned: false,
        });
        onComplete?.();
      };

      const hiddenByStyle = getComputedStyle(root).visibility === "hidden";
      updateIntroDiagnostics({
        state: "preparing",
        progress: 0,
        durationMs: 0,
        overlayActive: true,
        scrollLockOwned: false,
      });
      const eligible = isIntroEligible({
        reducedMotion,
        motionPreference,
        navigationType: getDocumentNavigationType(),
        seenInSession: readIntroSessionSeen(),
        replay,
        hiddenByStyle,
      });

      if (!eligible) {
        finish("skipped");
        return;
      }

      const compact =
        timingMode === "mobile"
          ? true
          : timingMode === "desktop"
            ? false
            : window.matchMedia("(max-width: 767px)").matches;

      releaseScrollLock = acquireScrollLock();
      updateIntroDiagnostics({
        state: "playing",
        progress: 0,
        durationMs: 0,
        overlayActive: true,
        scrollLockOwned: true,
      });

      const handleEscape = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          event.preventDefault();
          finish("interrupted");
        }
      };
      const handlePageHide = () => finish("interrupted");

      document.addEventListener("keydown", handleEscape);
      window.addEventListener("pagehide", handlePageHide, { once: true });

      timers.deadline = window.setTimeout(() => {
        finish("failed");
      }, INTRO_FAILSAFE_MS);

      if (simulateInterruption) {
        timers.interrupt = window.setTimeout(() => {
          finish("interrupted");
        }, 550);
      }

      try {
        if (simulateFailure) {
          throw new Error("Simulated cinematic intro initialization failure.");
        }
        const handle = createIntroTimeline({
          root,
          compact,
          previewStage,
          onReveal: markRevealing,
          onProgress: (progress) =>
            updateIntroDiagnostics({
              progress,
              durationMs: Math.round(performance.now() - startedAt),
            }),
          onComplete: () => finish("completed"),
        });
        timelineCleanup = handle.cleanup;
      } catch (error) {
        if (process.env.NODE_ENV !== "production") {
          console.error(
            "Cinematic intro initialization failed; revealing content.",
            error,
          );
        }
        finish("failed");
      }

      return () => {
        window.clearTimeout(timers.deadline);
        window.clearTimeout(timers.interrupt);
        document.removeEventListener("keydown", handleEscape);
        window.removeEventListener("pagehide", handlePageHide);
        timelineCleanup?.();
        timelineCleanup = undefined;
        releaseScrollLock?.();
        releaseScrollLock = undefined;
        updateIntroDiagnostics({
          overlayActive: false,
          scrollLockOwned: false,
        });
      };
    },
    {
      scope: ref,
      dependencies: [
        visible,
        reducedMotion,
        motionPreference,
        onComplete,
        replay,
        previewStage,
        timingMode,
        simulateFailure,
        simulateInterruption,
      ],
      revertOnUpdate: true,
    },
  );

  if (!visible) return null;

  return (
    <IntroCurtain curtainRef={ref}>
      <IntroMonogram
        showSweep={!reducedMotion}
        showOrbital={timingMode !== "mobile"}
      />
      <IntroName />
      <IntroGoldLine />
    </IntroCurtain>
  );
}
