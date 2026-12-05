"use client";

import { useRef } from "react";
import { useAnimationVisibility } from "@/hooks/use-animation-visibility";
import { Canvas } from "@react-three/fiber";
import { ACESFilmicToneMapping, SRGBColorSpace } from "three";
import type { RenderQuality } from "@/hooks/use-render-quality";
import { GoldSculpture } from "@/components/three/gold-sculpture";
import { GoldParticles } from "@/components/three/gold-particles";
import { LiquidGold } from "@/components/three/liquid-gold";
import { SceneLighting } from "@/components/three/scene-lighting";

type HeroSceneProps = {
  quality: RenderQuality;
  liquidEnabled: boolean;
  particlesEnabled: boolean;
  reducedMotion: boolean;
  onContextLost?: () => void;
};

export function HeroScene({
  quality,
  liquidEnabled,
  particlesEnabled,
  reducedMotion,
  onContextLost,
}: HeroSceneProps) {
  const wrapper = useRef<HTMLDivElement>(null);
  const onscreen = useAnimationVisibility(wrapper);
  const dpr = quality === "high" ? 1.5 : quality === "medium" ? 1.25 : 1;
  return (
    <div
      ref={wrapper}
      data-hero-rendering={onscreen ? "active" : "paused"}
      className="absolute inset-0"
    >
      <Canvas
        frameloop={onscreen ? "always" : "never"}
        dpr={[1, dpr]}
        gl={{
          alpha: true,
          antialias: quality !== "low",
          powerPreference: "high-performance",
        }}
        camera={{ position: [0, 0, 5.2], fov: 38 }}
        onCreated={({ gl }) => {
          gl.toneMapping = ACESFilmicToneMapping;
          gl.toneMappingExposure = 1;
          gl.outputColorSpace = SRGBColorSpace;
          gl.domElement.addEventListener(
            "webglcontextlost",
            (event) => {
              event.preventDefault();
              onContextLost?.();
            },
            { once: true },
          );
        }}
        aria-hidden="true"
      >
        <SceneLighting />
        <>
          <LiquidGold
            enabled={liquidEnabled && quality !== "low"}
            reducedMotion={reducedMotion}
          />
          {particlesEnabled ? (
            <GoldParticles quality={quality} reducedMotion={reducedMotion} />
          ) : null}
          <GoldSculpture quality={quality} reducedMotion={reducedMotion} />
        </>
      </Canvas>
    </div>
  );
}
