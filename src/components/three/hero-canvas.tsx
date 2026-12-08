"use client";
import { useEffect, useRef, useState } from "react";
import {
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from "three";
import { useAnimationVisibility } from "@/hooks/use-animation-visibility";
import type { RenderQuality } from "@/hooks/use-render-quality";
import { SceneFallback } from "./scene-fallback";
import { liquidFragment } from "@/lib/three/shaders/liquid-fragment";

type HeroCanvasProps = {
  quality: RenderQuality;
  liquidEnabled: boolean;
  particlesEnabled: boolean;
  spotlightEnabled: boolean;
};

export function HeroCanvas({
  quality,
  liquidEnabled,
  particlesEnabled,
  spotlightEnabled,
}: HeroCanvasProps) {
  const host = useRef<HTMLDivElement>(null);
  const running = useAnimationVisibility(host);
  const render = useRef<((running: boolean) => void) | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = host.current;
    const section = element?.closest("section");
    if (!element || !section || failed) return;
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2", {
      alpha: true,
      antialias: false,
    });
    if (!context) {
      queueMicrotask(() => setFailed(true));
      return;
    }
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ canvas, context, alpha: true });
    } catch {
      queueMicrotask(() => setFailed(true));
      return;
    }

    const dpr = quality === "high" ? 1.25 : quality === "medium" ? 1 : 0.75;
    renderer.setPixelRatio(Math.min(dpr, window.devicePixelRatio));
    const scene = new Scene();
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 2);
    camera.position.z = 1;
    const geometry = new PlaneGeometry(2, 2);
    const uniforms = {
      uTime: { value: 0 },
      uPointer: { value: new Vector2(0.75, 0.35) },
      uScrollProgress: { value: 0 },
      uIntensity: { value: liquidEnabled ? 1 : 0 },
      uParticles: { value: particlesEnabled ? 1 : 0 },
      uSpotlight: { value: spotlightEnabled ? 1 : 0 },
    };
    const material = new ShaderMaterial({
      uniforms,
      vertexShader:
        "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
      fragmentShader: liquidFragment,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    renderer.debug.onShaderError = () => setFailed(true);
    scene.add(new Mesh(geometry, material));
    element.append(canvas);

    const target = uniforms.uPointer.value.clone();
    let frame = 0;
    let lastTime: number | undefined;
    const draw = (time: number) => {
      const elapsed = lastTime === undefined ? 0 : time - lastTime;
      lastTime = time;
      uniforms.uTime.value += Math.min(elapsed, 40) / 1000;
      uniforms.uPointer.value.lerp(target, 1 - Math.exp(-elapsed / 140));
      uniforms.uScrollProgress.value = Math.min(
        1,
        window.scrollY / Math.max(1, element.clientHeight),
      );
      renderer.render(scene, camera);
      frame = requestAnimationFrame(draw);
    };
    render.current = (active) => {
      cancelAnimationFrame(frame);
      lastTime = undefined;
      if (active) frame = requestAnimationFrame(draw);
    };

    const resize = () =>
      renderer.setSize(element.clientWidth, element.clientHeight, false);
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();
    const pointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !spotlightEnabled) return;
      const bounds = section.getBoundingClientRect();
      target.set(
        (event.clientX - bounds.left) / bounds.width,
        1 - (event.clientY - bounds.top) / bounds.height,
      );
    };
    const reset = () => target.set(0.75, 0.35);
    const lost = () => setFailed(true);
    section.addEventListener("pointermove", pointer);
    section.addEventListener("pointerleave", reset);
    canvas.addEventListener("webglcontextlost", lost);
    return () => {
      render.current?.(false);
      render.current = null;
      observer.disconnect();
      section.removeEventListener("pointermove", pointer);
      section.removeEventListener("pointerleave", reset);
      canvas.removeEventListener("webglcontextlost", lost);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, [failed, quality, liquidEnabled, particlesEnabled, spotlightEnabled]);

  useEffect(() => {
    render.current?.(running);
  }, [
    running,
    failed,
    quality,
    liquidEnabled,
    particlesEnabled,
    spotlightEnabled,
  ]);

  return (
    <div
      ref={host}
      className="hero-canvas"
      data-hero-rendering={failed ? "fallback" : running ? "active" : "paused"}
    >
      {failed && <SceneFallback quality={quality} />}
    </div>
  );
}
