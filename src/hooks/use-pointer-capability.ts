"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function usePointerCapability() {
  const [canUseAdvancedPointer, setCanUseAdvancedPointer] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const updateCapability = () =>
      setCanUseAdvancedPointer(finePointer.matches);

    updateCapability();
    finePointer.addEventListener("change", updateCapability);
    return () => {
      finePointer.removeEventListener("change", updateCapability);
    };
  }, []);

  return canUseAdvancedPointer && !reducedMotion;
}
