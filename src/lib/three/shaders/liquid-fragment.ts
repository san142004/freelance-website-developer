export const liquidFragmentShader = `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uPointer;
  uniform float uIntensity;
  varying vec2 vUv;

  void main() {
    float wave = sin(vUv.x * 8.0 + vUv.y * 4.0 + uTime * 0.14 + uScroll * 0.36);
    float band = smoothstep(0.66, 0.97, wave);
    float pointerGlow = 1.0 - smoothstep(0.0, 0.55, distance(vUv, uPointer));
    vec3 dark = vec3(0.031, 0.031, 0.031);
    vec3 champagne = vec3(0.788, 0.663, 0.431);
    vec3 lightGold = vec3(0.910, 0.834, 0.682);
    vec3 color = mix(dark, champagne, band * 0.36 * uIntensity);
    color = mix(color, lightGold, pointerGlow * 0.10 * uIntensity);
    gl_FragColor = vec4(color, 0.42);
  }
`;
