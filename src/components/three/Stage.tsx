"use client";

import { ContactShadows, Environment, Lightformer } from "@react-three/drei";

/**
 * Dark studio: dim light panels for reflections (no HDRI download), plus two orange rim lights
 * behind the object — the cinematic look from the brief. Soft contact shadow underneath.
 */
export function Stage({ shadowY = -1.1, shadowOpacity = 0.55 }: { shadowY?: number; shadowOpacity?: number }) {
  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 5, 4]} intensity={1.1} castShadow />
      {/* Orange rim lights */}
      <pointLight position={[-4.5, 2.5, -3]} intensity={90} color="#F26B1D" distance={14} />
      <pointLight position={[4.5, 0.5, -3.5]} intensity={55} color="#F26B1D" distance={14} />
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={1.6} position={[0, 5, 3]} scale={[10, 3, 1]} />
        <Lightformer intensity={0.7} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer intensity={1.2} color="#F26B1D" position={[5, 0, -2]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
      </Environment>
      <ContactShadows position={[0, shadowY, 0]} opacity={shadowOpacity} scale={10} blur={2.8} far={3} color="#000000" />
    </>
  );
}
