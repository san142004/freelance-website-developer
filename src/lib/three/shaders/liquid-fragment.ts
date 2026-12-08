export const liquidFragment = `
varying vec2 vUv;
uniform float uTime, uScrollProgress, uIntensity, uSpotlight, uParticles;
uniform vec2 uPointer;

float hash(vec2 cell) {
  return fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec2 uv = vUv;
  float t = uTime * 0.19;
  float pointer = exp(-7.0 * dot(uv - uPointer, uv - uPointer)) * uSpotlight;
  float spine = 0.29 + 0.24 * sin(uv.x * 5.2 - 2.15 + t)
              + 0.13 * sin(uv.x * 9.5 + t * 0.67);
  float field = (uv.y - spine + 0.07 * pointer) / (0.17 + 0.15 * uv.x);
  field += 0.20 * sin(field * 3.2 + uv.x * 7.0 - t);
  float folds = sin(field * 29.0 + 2.1 * sin(uv.x * 9.0 + field * 2.0));
  float thread = pow(0.5 + 0.5 * folds, 12.0);
  float reflection = pow(0.5 + 0.5 * sin(field * 7.0 - uv.x * 4.0 + t), 4.0);
  float ribbon = exp(-field * field * 0.76);
  float weight = smoothstep(0.16, 0.94, uv.x) * smoothstep(0.0, 0.18, uv.y);
  float silk = ribbon * (0.09 + 0.22 * reflection + thread * (0.24 + 0.42 * reflection));
  vec2 dustGrid = uv * vec2(125.0, 79.0) + vec2(t * 0.32, -t * 0.56);
  vec2 cell = floor(dustGrid);
  float seed = hash(cell);
  vec2 center = vec2(seed, hash(cell + 12.0)) * 0.64 + 0.18;
  float dust = (1.0 - smoothstep(0.035, 0.11, length(fract(dustGrid) - center)))
    * step(0.96, seed) * (0.45 + 0.55 * sin(t + seed * 94.0));
  float grain = hash(gl_FragCoord.xy) * 0.012;
  float alpha = weight * (silk * uIntensity + dust * 0.55 * uParticles + ribbon * pointer * 0.10);
  alpha = alpha * (1.0 - 0.65 * uScrollProgress) + grain;
  vec3 gold = mix(vec3(0.55, 0.37, 0.18), vec3(0.91, 0.82, 0.64), reflection * 0.8 + thread * 0.2);
  gl_FragColor = vec4(gold, alpha);
}
`;
