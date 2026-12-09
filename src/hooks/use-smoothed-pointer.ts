"use client";

import { useEffect, useRef, type RefObject } from "react";
import { liquidGoldDefaults } from "@/shaders/liquid-gold/shader-config";

export type NormalizedPointer = {
  x: number;
  y: number;
};

export function normalizePointerCoordinates(
  clientX: number,
  clientY: number,
  bounds: Pick<DOMRect, "left" | "top" | "width" | "height">,
): NormalizedPointer {
  if (
    !Number.isFinite(clientX) ||
    !Number.isFinite(clientY) ||
    !Number.isFinite(bounds.width) ||
    !Number.isFinite(bounds.height) ||
    bounds.width <= 0 ||
    bounds.height <= 0
  ) {
    return {
      x: liquidGoldDefaults.restingPointer[0],
      y: liquidGoldDefaults.restingPointer[1],
    };
  }
  const x = Math.max(0, Math.min(1, (clientX - bounds.left) / bounds.width));
  const y = Math.max(
    0,
    Math.min(1, 1 - (clientY - bounds.top) / bounds.height),
  );
  return { x, y };
}

export function useSmoothedPointer(
  targetRef: RefObject<Element | null>,
  enabled = true,
) {
  const pointerRef = useRef<{
    targetX: number;
    targetY: number;
    active: boolean;
  }>({
    targetX: liquidGoldDefaults.restingPointer[0],
    targetY: liquidGoldDefaults.restingPointer[1],
    active: false,
  });

  useEffect(() => {
    const element = targetRef.current;
    if (!element || !enabled) {
      pointerRef.current.targetX = liquidGoldDefaults.restingPointer[0];
      pointerRef.current.targetY = liquidGoldDefaults.restingPointer[1];
      pointerRef.current.active = false;
      return;
    }

    let cachedBounds: DOMRect | null = null;

    const refreshBounds = () => {
      cachedBounds = element.getBoundingClientRect();
    };
    const handlePointerEnter = () => {
      refreshBounds();
    };
    const handlePointerMove = (event: Event) => {
      if (!(event instanceof PointerEvent) || event.pointerType !== "mouse")
        return;
      const bounds = (cachedBounds ??= element.getBoundingClientRect());
      const normalized = normalizePointerCoordinates(
        event.clientX,
        event.clientY,
        bounds,
      );
      pointerRef.current.targetX = normalized.x;
      pointerRef.current.targetY = normalized.y;
      pointerRef.current.active = true;
    };
    const handlePointerLeave = () => {
      cachedBounds = null;
      pointerRef.current.targetX = liquidGoldDefaults.restingPointer[0];
      pointerRef.current.targetY = liquidGoldDefaults.restingPointer[1];
      pointerRef.current.active = false;
    };

    window.addEventListener("resize", refreshBounds, { passive: true });
    element.addEventListener("pointerenter", handlePointerEnter);
    element.addEventListener("pointermove", handlePointerMove);
    element.addEventListener("pointerleave", handlePointerLeave);
    element.addEventListener("pointercancel", handlePointerLeave);

    return () => {
      window.removeEventListener("resize", refreshBounds);
      element.removeEventListener("pointerenter", handlePointerEnter);
      element.removeEventListener("pointermove", handlePointerMove);
      element.removeEventListener("pointerleave", handlePointerLeave);
      element.removeEventListener("pointercancel", handlePointerLeave);
      handlePointerLeave();
    };
  }, [targetRef, enabled]);

  return pointerRef;
}
