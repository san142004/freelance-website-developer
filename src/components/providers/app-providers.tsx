"use client";

import type { ReactNode } from "react";
import { SmoothScroll } from "@/components/animations/smooth-scroll";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <>
      <SmoothScroll />
      {children}
    </>
  );
}
