"use client";
import { useEffect, type ReactNode } from "react";
import {
  MotionQualityContext,
  useMotionQuality,
} from "@/hooks/use-motion-quality";
import type { MotionQuality } from "@/lib/animations/animation-config";

export function AdaptiveMotion() {
  const quality = useMotionQuality();
  useEffect(() => {
    document.documentElement.dataset.motionQuality = quality;
    return () => {
      delete document.documentElement.dataset.motionQuality;
    };
  }, [quality]);
  return null;
}

export function MotionPreview({
  quality,
  children,
}: {
  quality: MotionQuality;
  children: ReactNode;
}) {
  return (
    <MotionQualityContext.Provider value={quality}>
      {children}
    </MotionQualityContext.Provider>
  );
}
