import { Vector2, Vector3 } from "three";
import {
  getLiquidGoldConfig,
  liquidGoldDefaults,
} from "@/shaders/liquid-gold/shader-config";
import type { RenderQuality } from "@/hooks/use-render-quality";

export type LiquidGoldUniforms = {
  uTime: { value: number };
  uResolution: { value: Vector2 };
  uPointer: { value: Vector2 };
  uScrollProgress: { value: number };
  uScrollVelocity: { value: number };
  uScrollDirection: { value: number };
  uWaveAmplitude: { value: number };
  uFrequency: { value: number };
  uIntensity: { value: number };
  uColorDark: { value: Vector3 };
  uColorGold: { value: Vector3 };
  uColorHighlight: { value: Vector3 };
  uQuality: { value: number };
  uMotionEnabled: { value: number };
  uParticleDensity: { value: number };
  uSpotlight: { value: number };
};

export function createLiquidGoldUniforms(options: {
  quality: RenderQuality;
  liquidEnabled?: boolean;
  particlesEnabled?: boolean;
  spotlightEnabled?: boolean;
  waveAmplitude?: number;
  frequency?: number;
  intensity?: number;
}): LiquidGoldUniforms {
  const config = getLiquidGoldConfig(options.quality);
  const liquidActive = options.liquidEnabled ?? true;
  const particlesActive = options.particlesEnabled ?? true;
  const spotlightActive = options.spotlightEnabled ?? true;
  const qualityNumeric =
    options.quality === "high" ? 3 : options.quality === "medium" ? 2 : 1;

  return {
    uTime: { value: 0 },
    uResolution: { value: new Vector2(1440, 900) },
    uPointer: {
      value: new Vector2(
        liquidGoldDefaults.restingPointer[0],
        liquidGoldDefaults.restingPointer[1],
      ),
    },
    uScrollProgress: { value: 0 },
    uScrollVelocity: { value: 0 },
    uScrollDirection: { value: 0 },
    uWaveAmplitude: {
      value:
        (options.waveAmplitude ?? config.waveAmplitude) *
        (liquidActive ? 1 : 0),
    },
    uFrequency: { value: options.frequency ?? config.frequency },
    uIntensity: {
      value: (options.intensity ?? config.intensity) * (liquidActive ? 1 : 0),
    },
    uColorDark: {
      value: new Vector3(...liquidGoldDefaults.colors.dark),
    },
    uColorGold: {
      value: new Vector3(...liquidGoldDefaults.colors.gold),
    },
    uColorHighlight: {
      value: new Vector3(...liquidGoldDefaults.colors.highlight),
    },
    uQuality: { value: qualityNumeric },
    uMotionEnabled: { value: options.quality === "static" ? 0 : 1 },
    uParticleDensity: {
      value: particlesActive ? config.particleDensity : 0,
    },
    uSpotlight: {
      value: spotlightActive ? config.spotlightStrength : 0,
    },
  };
}
