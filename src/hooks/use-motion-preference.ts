"use client";

import { useSyncExternalStore } from "react";
import {
  getMotionPreferenceSnapshot,
  subscribeToMotionPreference,
  type MotionPreference,
} from "@/lib/animations/motion-preference";

const getServerMotionPreference = (): MotionPreference => "standard";

export function useMotionPreference(): MotionPreference {
  return useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreferenceSnapshot,
    getServerMotionPreference,
  );
}
