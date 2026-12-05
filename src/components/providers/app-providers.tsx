"use client";

import type { ReactNode } from "react";
import { TransitionProvider } from "@/components/animations/transition-provider";
import { AdaptiveMotion } from "@/components/animations/adaptive-motion";
import { SmoothScroll } from "@/components/animations/smooth-scroll";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <>
      <AdaptiveMotion />
      <SmoothScroll />
      <TransitionProvider>{children}</TransitionProvider>
    </>
  );
}
