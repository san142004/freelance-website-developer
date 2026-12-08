"use client";

import { useSyncExternalStore } from "react";
import {
  getScrollSample,
  subscribeToScroll,
} from "@/lib/animations/scroll-coordinator";

const getProgressSnapshot = () => getScrollSample().progress;
const getServerProgressSnapshot = () => 0;

export function useScrollProgress() {
  return useSyncExternalStore(
    subscribeToScroll,
    getProgressSnapshot,
    getServerProgressSnapshot,
  );
}
