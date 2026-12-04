"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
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

function PauseWhenHidden({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState(true);

  useEffect(() => {
    const update = () => setActive(!document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  return active ? children : null;
}

export function HeroScene({
  quality,
  liquidEnabled,
  particlesEnabled,
  reducedMotion,
  onContextLost,
}: HeroSceneProps) {
  const dpr = quality === "high" ? 1.5 : quality === "medium" ? 1.25 : 1;
  return (
    <Canvas
      dpr={[1, dpr]}
      gl={{
        alpha: true,
        antialias: quality !== "low",
        powerPreference: "high-performance",
      }}
      camera={{ position: [0, 0, 5.2], fov: 38 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1;
        gl.outputColorSpace = THREE.SRGBColorSpace;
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
      <PauseWhenHidden>
        <LiquidGold
          enabled={liquidEnabled && quality !== "low"}
          reducedMotion={reducedMotion}
        />
        {particlesEnabled ? (
          <GoldParticles quality={quality} reducedMotion={reducedMotion} />
        ) : null}
        <GoldSculpture quality={quality} reducedMotion={reducedMotion} />
      </PauseWhenHidden>
    </Canvas>
  );
}
