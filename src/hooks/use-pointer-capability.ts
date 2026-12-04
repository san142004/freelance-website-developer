"use client";

import { useEffect, useState } from "react";

export function usePointerCapability() {
  const [canUseAdvancedPointer, setCanUseAdvancedPointer] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const updateCapability = () => {
      setCanUseAdvancedPointer(
        finePointer.matches &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      );
    };

    updateCapability();
    finePointer.addEventListener("change", updateCapability);
    return () => finePointer.removeEventListener("change", updateCapability);
  }, []);

  return canUseAdvancedPointer;
}
