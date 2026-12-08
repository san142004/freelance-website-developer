"use client";

import { useSyncExternalStore } from "react";
import {
  getMotionPreferenceSnapshot,
  subscribeToMotionPreference,
} from "@/lib/animations/motion-preference";

export function useMotionPreference() {
  return useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreferenceSnapshot,
    () => "standard",
  );
}
