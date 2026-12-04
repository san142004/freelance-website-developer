"use client";

import { useState } from "react";

export function useWebGLSupport() {
  const [supported] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      const canvas = document.createElement("canvas");
      const context =
        canvas.getContext("webgl2") ??
        canvas.getContext("webgl") ??
        canvas.getContext("experimental-webgl");
      return Boolean(context);
    } catch {
      return false;
    }
  });

  return supported;
}
