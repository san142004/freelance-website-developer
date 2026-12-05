"use client";

import { useRef } from "react";
import { useScrollVelocity } from "@/hooks/use-scroll-velocity";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { liquidFragmentShader } from "@/lib/three/shaders/liquid-fragment";
import { liquidVertexShader } from "@/lib/three/shaders/liquid-vertex";

type LiquidGoldProps = {
  enabled: boolean;
  reducedMotion: boolean;
};

export function LiquidGold({ enabled, reducedMotion }: LiquidGoldProps) {
  const readScroll = useScrollVelocity();
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const targetPointerRef = useRef(new THREE.Vector2(0.5, 0.5));

  useFrame((state, delta) => {
    if (!meshRef.current || !materialRef.current || reducedMotion) return;
    const uniforms = materialRef.current.uniforms;
    uniforms.uTime.value += Math.min(delta, 0.05);
    uniforms.uScroll.value = THREE.MathUtils.lerp(
      uniforms.uScroll.value,
      Math.min(1, readScroll().position / 900),
      1 - Math.exp(-delta * 3),
    );
    const pointer = uniforms.uPointer.value as THREE.Vector2;
    targetPointerRef.current.set(
      (state.pointer.x + 1) * 0.5,
      (state.pointer.y + 1) * 0.5,
    );
    pointer.lerp(targetPointerRef.current, 1 - Math.exp(-delta * 2));
  });

  if (!enabled) return null;

  return (
    <mesh ref={meshRef} position={[0, 0, -2.2]} scale={[5.5, 3.8, 1]}>
      <planeGeometry args={[2, 2, 80, 50]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={{
          uTime: { value: 0 },
          uPointer: { value: new THREE.Vector2(0.5, 0.5) },
          uScroll: { value: 0 },
          uIntensity: { value: enabled ? 1 : 0 },
        }}
        vertexShader={liquidVertexShader}
        fragmentShader={liquidFragmentShader}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
