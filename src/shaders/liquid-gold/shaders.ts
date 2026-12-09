export const liquidGoldVertexShader = /* glsl */ `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const liquidGoldFragmentShader = /* glsl */ `
precision highp float;

varying vec2 vUv;

uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uScrollProgress;
uniform float uScrollVelocity;
uniform float uScrollDirection;
uniform float uWaveAmplitude;
uniform float uFrequency;
uniform float uIntensity;
uniform vec3 uColorDark;
uniform vec3 uColorGold;
uniform vec3 uColorHighlight;
uniform float uQuality;
uniform float uMotionEnabled;
uniform float uParticleDensity;
uniform float uSpotlight;

float hash(vec2 cell) {
  return fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  vec2 uv = vUv;
  float aspect = clamp(uResolution.x / max(uResolution.y, 1.0), 0.55, 2.2);
  float t = uTime * 0.19 * uMotionEnabled;

  // Bounded scroll & velocity influence so fast scrolling stays graceful.
  float scrollShift = uScrollProgress * 0.14;
  float velocityLift = clamp(uScrollVelocity, -1.0, 1.0) * 0.045;
  float directionPhase = clamp(uScrollDirection, -1.0, 1.0) * 0.12 * uScrollProgress;

  vec2 deltaPointer = (uv - uPointer) * vec2(aspect, 1.0);
  float pointerField = exp(-5.6 * dot(deltaPointer, deltaPointer)) * uSpotlight;

  float freq = max(0.4, uFrequency);
  float amp = clamp(uWaveAmplitude, 0.0, 2.0);

  // Primary flowing silk spine anchored toward the lower-right composition.
  float spine = (0.30 - scrollShift)
    + (0.22 * amp + abs(velocityLift) * 0.35) * sin(uv.x * 5.0 * freq - 2.1 + t + directionPhase)
    + 0.12 * amp * sin(uv.x * 9.2 * freq + t * 0.67 - velocityLift * 2.0);

  float field = (uv.y - spine + 0.065 * pointerField + velocityLift * 0.5) / (0.17 + 0.15 * uv.x);
  field += 0.21 * amp * sin(field * 3.1 + uv.x * 6.8 * freq - t);

  // Fine strands and secondary harmonic layer gated by quality.
  float folds = sin(field * 28.0 + 2.05 * sin(uv.x * 8.6 * freq + field * 2.0));
  float thread = pow(0.5 + 0.5 * folds, 12.0);

  if (uQuality > 1.5) {
    float secondary = sin(field * 15.0 - uv.x * 5.2 * freq + t * 0.85);
    thread = max(thread, 0.58 * pow(0.5 + 0.5 * secondary, 10.0));
  }

  float reflection = pow(0.5 + 0.5 * sin(field * 6.8 - uv.x * 4.2 + t + pointerField * 1.4), 4.0);
  float ribbon = exp(-field * field * 0.76);

  // Keep left/upper headline zone dark and feather bottom edge seamlessly into Royal Black.
  float compositionWeight = smoothstep(0.14, 0.92, uv.x) * smoothstep(0.0, 0.18, uv.y) * smoothstep(1.0, 0.86, uv.y);
  float silk = ribbon * (0.09 + 0.23 * reflection + thread * (0.26 + 0.44 * reflection));

  // Sparse golden particles unified inside the same shader pass.
  float dust = 0.0;
  if (uParticleDensity > 0.01) {
    vec2 dustGrid = uv * vec2(118.0 * aspect * 0.62, 76.0) + vec2(t * 0.28, -t * 0.52 - scrollShift * 1.8);
    vec2 cell = floor(dustGrid);
    float seed = hash(cell);
    float threshold = mix(0.992, 0.958, clamp(uParticleDensity, 0.0, 1.0));
    vec2 center = vec2(seed, hash(cell + 12.0)) * 0.62 + 0.19;
    float sparkle = 1.0 - smoothstep(0.032, 0.105, length(fract(dustGrid) - center));
    float twinkle = 0.45 + 0.55 * sin(t * 1.3 + seed * 94.0);
    dust = sparkle * step(threshold, seed) * twinkle;
  }

  float grain = (hash(gl_FragCoord.xy) - 0.5) * 0.014;
  float scrollFade = 1.0 - 0.58 * smoothstep(0.15, 1.0, uScrollProgress);
  float alpha = compositionWeight * (silk * uIntensity + dust * 0.52 * uParticleDensity + ribbon * pointerField * 0.12);
  alpha = clamp(alpha * scrollFade + grain, 0.0, 0.95);

  vec3 baseTone = mix(uColorDark, uColorGold, clamp(0.45 + reflection * 0.55, 0.0, 1.0));
  vec3 goldColor = mix(baseTone, uColorHighlight, clamp(reflection * 0.72 + thread * 0.28 + pointerField * 0.18, 0.0, 1.0));

  gl_FragColor = vec4(goldColor, alpha);
}
`;
