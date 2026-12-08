"use client";

import { useEffect, useState } from "react";

export function usePointerCapability() {
  const [canUseAdvancedPointer, setCanUseAdvancedPointer] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateCapability = () => {
      setCanUseAdvancedPointer(finePointer.matches && !reducedMotion.matches);
    };

    updateCapability();
    finePointer.addEventListener("change", updateCapability);
    reducedMotion.addEventListener("change", updateCapability);
    return () => {
      finePointer.removeEventListener("change", updateCapability);
      reducedMotion.removeEventListener("change", updateCapability);
    };
  }, []);

  return canUseAdvancedPointer;
}
