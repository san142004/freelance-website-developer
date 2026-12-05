"use client";

import { useEffect, useMemo, useRef } from "react";
import { useScrollVelocity } from "@/hooks/use-scroll-velocity";
import { useFrame } from "@react-three/fiber";
import {
  BufferGeometry,
  DoubleSide,
  Float32BufferAttribute,
  MathUtils,
  Vector3,
  type Group,
} from "three";
import type { RenderQuality } from "@/hooks/use-render-quality";

type GoldSculptureProps = {
  quality: RenderQuality;
  reducedMotion: boolean;
};

export function GoldSculpture({ quality, reducedMotion }: GoldSculptureProps) {
  const readScroll = useScrollVelocity();
  const groupRef = useRef<Group>(null);
  const geometry = useMemo(() => {
    const segments = quality === "high" ? 220 : quality === "medium" ? 150 : 96;
    const vertices: number[] = [];
    const indices: number[] = [];
    const center = new Vector3();
    const tangent = new Vector3();
    const normal = new Vector3();
    const binormal = new Vector3();
    const point = new Vector3();

    for (let i = 0; i <= segments; i += 1) {
      const t = (i / segments) * Math.PI * 2;
      center.set(
        Math.cos(t) * 1.15,
        Math.sin(t * 1.35) * 1.02,
        Math.sin(t) * 0.48,
      );
      tangent
        .set(
          -Math.sin(t) * 1.15,
          Math.cos(t * 1.35) * 1.377,
          Math.cos(t) * 0.48,
        )
        .normalize();
      normal.set(-center.y, center.x, 0).normalize();
      binormal.crossVectors(tangent, normal).normalize();

      for (let side = -1; side <= 1; side += 2) {
        const width = 0.34;
        const thickness = side * 0.105;
        const twist = t * 1.15;
        point
          .copy(center)
          .addScaledVector(normal, Math.cos(twist) * width)
          .addScaledVector(binormal, thickness)
          .addScaledVector(tangent, Math.sin(twist) * 0.12);
        vertices.push(point.x, point.y, point.z);
      }
    }

    for (let i = 0; i < segments; i += 1) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, c, b, b, c, d);
    }

    const buffer = new BufferGeometry();
    buffer.setAttribute("position", new Float32BufferAttribute(vertices, 3));
    buffer.setIndex(indices);
    buffer.computeVertexNormals();
    buffer.computeBoundingSphere();
    return buffer;
  }, [quality]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const group = groupRef.current;
    const pointer = state.pointer;
    const scroll = Math.min(1, readScroll().position / 900);
    const smoothing = 1 - Math.exp(-delta * 3);

    if (!reducedMotion) {
      group.rotation.y += delta * 0.08;
      group.position.y = MathUtils.lerp(
        group.position.y,
        Math.sin(state.clock.elapsedTime * 0.55) * 0.08 - scroll * 0.35,
        smoothing,
      );
    }
    group.rotation.x = MathUtils.lerp(
      group.rotation.x,
      pointer.y * 0.12 - scroll * 0.08,
      smoothing,
    );
    group.rotation.z = MathUtils.lerp(
      group.rotation.z,
      pointer.x * 0.08,
      smoothing,
    );
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color="#C9A96E"
          metalness={0.82}
          roughness={0.36}
          clearcoat={0.32}
          clearcoatRoughness={0.22}
          envMapIntensity={1.15}
          side={DoubleSide}
        />
      </mesh>
    </group>
  );
}
