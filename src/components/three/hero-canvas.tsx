"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import type { RenderQuality } from "@/hooks/use-render-quality";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useWebGLSupport } from "@/hooks/use-webgl-support";
import { SceneErrorBoundary } from "@/components/three/scene-error-boundary";
import { SceneFallback } from "@/components/three/scene-fallback";

const HeroScene = dynamic(
  () =>
    import("@/components/three/hero-scene").then((module) => module.HeroScene),
  { ssr: false },
);

type HeroCanvasProps = {
  quality: RenderQuality;
  sculptureEnabled: boolean;
  liquidEnabled: boolean;
  particlesEnabled: boolean;
};

export function HeroCanvas({
  quality,
  sculptureEnabled,
  liquidEnabled,
  particlesEnabled,
}: HeroCanvasProps) {
  const reducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();
  const [contextLost, setContextLost] = useState(false);

  if (
    quality === "static" ||
    !sculptureEnabled ||
    !webglSupported ||
    contextLost
  ) {
    return <SceneFallback quality={quality} />;
  }

  return (
    <SceneErrorBoundary fallback={<SceneFallback quality={quality} />}>
      <div
        aria-hidden="true"
        className="absolute inset-0"
        onContextMenu={(event) => event.preventDefault()}
      >
        <HeroScene
          quality={quality}
          liquidEnabled={liquidEnabled}
          particlesEnabled={particlesEnabled}
          reducedMotion={reducedMotion}
          onContextLost={() => setContextLost(true)}
        />
      </div>
    </SceneErrorBoundary>
  );
}
