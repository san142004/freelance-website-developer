import { getScrollSample } from "@/lib/animations/scroll-coordinator";

// Keep the read in the calling animation's existing render loop.
export function useScrollVelocity() {
  return getScrollSample;
}
