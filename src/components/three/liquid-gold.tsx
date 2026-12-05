"use client";

import { useMemo, useRef } from "react";
import { useScrollVelocity } from "@/hooks/use-scroll-velocity";
import { useFrame } from "@react-three/fiber";
import {
  DoubleSide,
  MathUtils,
  Vector2,
  type Mesh,
  type ShaderMaterial,
} from "three";
import { liquidFragmentShader } from "@/lib/three/shaders/liquid-fragment";
import { liquidVertexShader } from "@/lib/three/shaders/liquid-vertex";

type LiquidGoldProps = {
  enabled: boolean;
  reducedMotion: boolean;
};

export function LiquidGold({ enabled, reducedMotion }: LiquidGoldProps) {
  const readScroll = useScrollVelocity();
  const meshRef = useRef<Mesh>(null);
  const materialRef = useRef<ShaderMaterial>(null);
  const targetPointerRef = useRef(new Vector2(0.5, 0.5));
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new Vector2(0.5, 0.5) },
      uScroll: { value: 0 },
      uIntensity: { value: 1 },
    }),
    [],
  );

  useFrame((state, delta) => {
    if (!meshRef.current || !materialRef.current || reducedMotion) return;
    const shaderUniforms = materialRef.current.uniforms;
    shaderUniforms.uIntensity.value = enabled ? 1 : 0;
    shaderUniforms.uTime.value += Math.min(delta, 0.05);
    shaderUniforms.uScroll.value = MathUtils.lerp(
      shaderUniforms.uScroll.value,
      Math.min(1, readScroll().position / 900),
      1 - Math.exp(-delta * 3),
    );
    const pointer = shaderUniforms.uPointer.value as Vector2;
    targetPointerRef.current.set(
      (state.pointer.x + 1) * 0.5,
      (state.pointer.y + 1) * 0.5,
    );
    pointer.lerp(targetPointerRef.current, 1 - Math.exp(-delta * 2));
  });

  if (!enabled) return null;

  return (
    <mesh ref={meshRef} position={[0, 0, -2.2]} scale={[5.5, 3.8, 1]}>
      <planeGeometry args={[2, 2, 64, 40]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={liquidVertexShader}
        fragmentShader={liquidFragmentShader}
        transparent
        depthWrite={false}
        side={DoubleSide}
      />
    </mesh>
  );
}
