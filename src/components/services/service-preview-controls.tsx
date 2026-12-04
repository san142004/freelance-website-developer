"use client";

import { RotateCw } from "lucide-react";

export function ServicePreviewControls() {
  return (
    <button
      type="button"
      className="service-preview-control"
      onClick={() => document.dispatchEvent(new Event("replay-service-motion"))}
    >
      <RotateCw aria-hidden="true" size={16} />
      Replay line motion
    </button>
  );
}
