export const liquidVertexShader = `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uIntensity;

  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 transformed = position;
    float waveA = sin(position.x * 1.35 + uTime * 0.22);
    float waveB = cos(position.y * 1.15 - uTime * 0.16);
    float pointerWave = distance(uv, uPointer) * 0.12;
    transformed.z += (waveA + waveB) * 0.08 * uIntensity;
    transformed.z -= pointerWave * uIntensity;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
  }
`;
