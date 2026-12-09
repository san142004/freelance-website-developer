"use client";

import { useEffect, useRef, useState } from "react";
import {
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";
import { useAnimationVisibility } from "@/hooks/use-animation-visibility";
import { usePointerCapability } from "@/hooks/use-pointer-capability";
import { useSmoothedPointer } from "@/hooks/use-smoothed-pointer";
import type { RenderQuality } from "@/hooks/use-render-quality";
import { getScrollSample } from "@/lib/animations/scroll-coordinator";
import {
  getLiquidGoldConfig,
  liquidGoldDefaults,
  normalizeVelocityForShader,
} from "@/shaders/liquid-gold/shader-config";
import {
  liquidGoldFragmentShader,
  liquidGoldVertexShader,
} from "@/shaders/liquid-gold/shaders";
import {
  createLiquidGoldUniforms,
  type LiquidGoldUniforms,
} from "@/shaders/liquid-gold/uniforms";
import { HeroBackgroundFallback } from "@/components/animations/hero/hero-background-fallback";

export type HeroDiagnosticsSnapshot = {
  quality: RenderQuality;
  dpr: number;
  webglAvailable: boolean;
  width: number;
  height: number;
  visible: boolean;
  shaderReady: boolean;
  scrollProgress: number;
  normalizedVelocity: number;
  fps: number;
};

export type LiquidGoldSceneProps = {
  quality: RenderQuality;
  liquidEnabled?: boolean;
  particlesEnabled?: boolean;
  spotlightEnabled?: boolean;
  waveAmplitude?: number;
  frequency?: number;
  intensity?: number;
  speed?: number;
  simulatedScrollProgress?: number;
  simulatedScrollVelocity?: number;
  simulatedPointer?: { x: number; y: number } | null;
  simulateFailure?: boolean;
  onDiagnostics?: (snapshot: HeroDiagnosticsSnapshot) => void;
};

export function LiquidGoldScene({
  quality,
  liquidEnabled = true,
  particlesEnabled = true,
  spotlightEnabled = true,
  waveAmplitude,
  frequency,
  intensity,
  speed = 1,
  simulatedScrollProgress,
  simulatedScrollVelocity,
  simulatedPointer = null,
  simulateFailure = false,
  onDiagnostics,
}: LiquidGoldSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const running = useAnimationVisibility(hostRef);
  const canUsePointer = usePointerCapability();
  const renderControlRef = useRef<((active: boolean) => void) | null>(null);
  const uniformsRef = useRef<LiquidGoldUniforms | null>(null);
  const diagnosticsRef = useRef(onDiagnostics);
  const controlsRef = useRef({
    speed,
    simulatedScrollProgress,
    simulatedScrollVelocity,
    simulatedPointer,
  });
  const [failed, setFailed] = useState(false);

  const pointerActive =
    spotlightEnabled && canUsePointer && simulatedPointer === null;
  const pointerRef = useSmoothedPointer(sectionRef, pointerActive);

  useEffect(() => {
    diagnosticsRef.current = onDiagnostics;
  }, [onDiagnostics]);

  useEffect(() => {
    controlsRef.current = {
      speed,
      simulatedScrollProgress,
      simulatedScrollVelocity,
      simulatedPointer,
    };
  }, [
    speed,
    simulatedScrollProgress,
    simulatedScrollVelocity,
    simulatedPointer,
  ]);

  useEffect(() => {
    if (!uniformsRef.current) return;
    const config = getLiquidGoldConfig(quality);
    const uniforms = uniformsRef.current;
    uniforms.uWaveAmplitude.value =
      (waveAmplitude ?? config.waveAmplitude) * (liquidEnabled ? 1 : 0);
    uniforms.uFrequency.value = frequency ?? config.frequency;
    uniforms.uIntensity.value =
      (intensity ?? config.intensity) * (liquidEnabled ? 1 : 0);
    uniforms.uParticleDensity.value = particlesEnabled
      ? config.particleDensity
      : 0;
    uniforms.uSpotlight.value = spotlightEnabled ? config.spotlightStrength : 0;
    uniforms.uQuality.value =
      quality === "high" ? 3 : quality === "medium" ? 2 : 1;
    uniforms.uMotionEnabled.value = quality === "static" ? 0 : 1;
  }, [
    quality,
    liquidEnabled,
    particlesEnabled,
    spotlightEnabled,
    waveAmplitude,
    frequency,
    intensity,
  ]);

  useEffect(() => {
    const element = hostRef.current;
    const section = element?.closest("section");
    sectionRef.current = section ?? null;
    if (!element || !section || simulateFailure) {
      return;
    }

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2", {
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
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

    const config = getLiquidGoldConfig(quality);
    const appliedDpr = Math.min(config.dprCap, window.devicePixelRatio || 1);
    renderer.setPixelRatio(appliedDpr);

    const scene = new Scene();
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 2);
    camera.position.z = 1;
    const geometry = new PlaneGeometry(2, 2);
    const uniforms = createLiquidGoldUniforms({
      quality,
      liquidEnabled,
      particlesEnabled,
      spotlightEnabled,
      waveAmplitude,
      frequency,
      intensity,
    });
    uniformsRef.current = uniforms;

    const material = new ShaderMaterial({
      uniforms,
      vertexShader: liquidGoldVertexShader,
      fragmentShader: liquidGoldFragmentShader,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });

    let shaderReady = true;
    renderer.debug.onShaderError = () => {
      shaderReady = false;
      setFailed(true);
    };
    scene.add(new Mesh(geometry, material));
    element.append(canvas);

    let frame = 0;
    let lastTime: number | undefined;
    let heroHeight = Math.max(1, element.clientHeight);
    let smoothedVelocity = 0;
    let smoothedDirection = 0;
    let fpsCounter = 0;
    let fpsLastReport = performance.now();
    let currentFps = 0;
    let contextRestoreAttempts = 0;

    const emitDiagnostics = () => {
      diagnosticsRef.current?.({
        quality,
        dpr: appliedDpr,
        webglAvailable: true,
        width: element.clientWidth,
        height: element.clientHeight,
        visible: running,
        shaderReady,
        scrollProgress: uniforms.uScrollProgress.value,
        normalizedVelocity: uniforms.uScrollVelocity.value,
        fps: currentFps,
      });
    };

    const draw = (time: number) => {
      const elapsed = lastTime === undefined ? 0 : time - lastTime;
      lastTime = time;
      const dt = Math.min(elapsed, 40) / 1000;
      const {
        speed: activeSpeed,
        simulatedScrollProgress: simProgress,
        simulatedScrollVelocity: simVelocity,
        simulatedPointer: simPointer,
      } = controlsRef.current;

      uniforms.uTime.value += dt * config.speed * activeSpeed;

      const targetX = simPointer ? simPointer.x : pointerRef.current.targetX;
      const targetY = simPointer ? simPointer.y : pointerRef.current.targetY;
      const pointerSmoothing = 1 - Math.exp(-elapsed / 140);
      uniforms.uPointer.value.x +=
        (targetX - uniforms.uPointer.value.x) * pointerSmoothing;
      uniforms.uPointer.value.y +=
        (targetY - uniforms.uPointer.value.y) * pointerSmoothing;

      const scrollSample = getScrollSample();
      const targetProgress =
        simProgress ?? Math.min(1, Math.max(0, window.scrollY / heroHeight));
      const targetVelocity =
        simVelocity ?? normalizeVelocityForShader(scrollSample.velocity);
      const targetDirection =
        scrollSample.direction === "down"
          ? 1
          : scrollSample.direction === "up"
            ? -1
            : 0;

      const scrollSmoothing = 1 - Math.exp(-elapsed / 120);
      uniforms.uScrollProgress.value +=
        (targetProgress - uniforms.uScrollProgress.value) * scrollSmoothing;
      smoothedVelocity += (targetVelocity - smoothedVelocity) * scrollSmoothing;
      smoothedDirection +=
        (targetDirection - smoothedDirection) * scrollSmoothing;
      uniforms.uScrollVelocity.value = smoothedVelocity;
      uniforms.uScrollDirection.value = smoothedDirection;

      renderer.render(scene, camera);

      fpsCounter++;
      if (time - fpsLastReport >= 500) {
        currentFps = Math.round((fpsCounter * 1000) / (time - fpsLastReport));
        fpsCounter = 0;
        fpsLastReport = time;
        emitDiagnostics();
      }

      frame = requestAnimationFrame(draw);
    };

    renderControlRef.current = (active) => {
      cancelAnimationFrame(frame);
      lastTime = undefined;
      if (active) {
        frame = requestAnimationFrame(draw);
      } else {
        currentFps = 0;
        emitDiagnostics();
      }
    };

    const resize = () => {
      const width = Math.max(1, element.clientWidth);
      const height = Math.max(1, element.clientHeight);
      heroHeight = height;
      uniforms.uResolution.value.set(width, height);
      renderer.setSize(width, height, false);
      emitDiagnostics();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      renderControlRef.current?.(false);
      setFailed(true);
    };
    const handleContextRestored = () => {
      if (contextRestoreAttempts >= 1) return;
      contextRestoreAttempts++;
      setFailed(false);
    };

    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);

    return () => {
      renderControlRef.current?.(false);
      renderControlRef.current = null;
      uniformsRef.current = null;
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
    // Intentional stable scene setup per quality/failure state; live uniforms update in-place above.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quality, simulateFailure]);

  useEffect(() => {
    if (failed || simulateFailure) {
      diagnosticsRef.current?.({
        quality,
        dpr: 1,
        webglAvailable: false,
        width: hostRef.current?.clientWidth ?? 0,
        height: hostRef.current?.clientHeight ?? 0,
        visible: running,
        shaderReady: false,
        scrollProgress: simulatedScrollProgress ?? 0,
        normalizedVelocity: simulatedScrollVelocity ?? 0,
        fps: 0,
      });
      return;
    }
    renderControlRef.current?.(running);
  }, [
    running,
    failed,
    simulateFailure,
    quality,
    simulatedScrollProgress,
    simulatedScrollVelocity,
  ]);

  const showFallback = failed || simulateFailure;

  return (
    <div
      ref={hostRef}
      className="hero-canvas"
      data-hero-rendering={
        showFallback ? "fallback" : running ? "active" : "paused"
      }
      data-resting-pointer={`${liquidGoldDefaults.restingPointer[0]},${liquidGoldDefaults.restingPointer[1]}`}
    >
      {showFallback && (
        <HeroBackgroundFallback
          quality={quality}
          particlesEnabled={particlesEnabled}
        />
      )}
    </div>
  );
}
