"use client";

export function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.22} />
      <directionalLight position={[4, 5, 6]} intensity={2.05} color="#F5E6C8" />
      <directionalLight position={[-5, 1, 3]} intensity={1.1} color="#C9A96E" />
      <pointLight position={[0, -3, 4]} intensity={0.8} color="#806638" />
    </>
  );
}
