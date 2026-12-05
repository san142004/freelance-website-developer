"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { BufferGeometry, Points } from "three";
import type { RenderQuality } from "@/hooks/use-render-quality";

type GoldParticlesProps = {
  quality: RenderQuality;
  reducedMotion: boolean;
};

export function GoldParticles({ quality, reducedMotion }: GoldParticlesProps) {
  const pointsRef = useRef<Points>(null);
  const geometryRef = useRef<BufferGeometry>(null);
  const positions = useMemo(() => {
    const count = quality === "high" ? 220 : quality === "medium" ? 90 : 36;
    const value = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const seedA = ((i * 37) % 101) / 101 - 0.5;
      const seedB = ((i * 61) % 97) / 97 - 0.5;
      const seedC = ((i * 83) % 89) / 89 - 0.5;
      value[i * 3] = seedA * 5.5;
      value[i * 3 + 1] = seedB * 4.2;
      value[i * 3 + 2] = seedC * 2.5 - 0.8;
    }
    return value;
  }, [quality]);

  useEffect(() => {
    const geometry = geometryRef.current;
    return () => geometry?.dispose();
  }, [positions]);

  useFrame((state, delta) => {
    if (!pointsRef.current || reducedMotion) return;
    pointsRef.current.rotation.y += delta * 0.012;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry ref={geometryRef}>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#E8D5AE"
        size={0.018}
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
