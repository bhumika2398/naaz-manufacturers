"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { boxArtTexture } from "./textures";
import { Stage } from "./Stage";

const W = 1.4;
const D = 0.9;
const H = 1.1;
const T = 0.014;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const range = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** Materials live outside React so useFrame can animate their opacity (compiler rule). */
let materials: ReturnType<typeof createMaterials> | null = null;
function createMaterials(art: THREE.Texture) {
  return {
    print: new THREE.MeshStandardMaterial({ map: art, roughness: 0.55, metalness: 0.1, transparent: true, opacity: 0 }),
    blank: new THREE.MeshStandardMaterial({ color: "#232327", roughness: 0.6, metalness: 0.3 }),
    foil: new THREE.MeshStandardMaterial({ color: "#d9dce1", metalness: 1, roughness: 0.2, transparent: true, opacity: 0 }),
    waste: new THREE.MeshStandardMaterial({ color: "#1a1a1d", roughness: 0.85, transparent: true }),
    die: new THREE.LineDashedMaterial({ color: "#F26B1D", dashSize: 0.06, gapSize: 0.04, transparent: true, opacity: 0 }),
  };
}
const getMaterials = (art: THREE.Texture) => (materials ??= createMaterials(art));

/**
 * Flat sheet → printed → foiled → die-cut → folded box.
 * Every value is a pure function of `progressRef` (0–1, driven by scroll), so it stops when scrolling stops.
 */
function BoxNet({ progressRef }: { progressRef: RefObject<number> }) {
  const art = boxArtTexture();
  const m = getMaterials(art);
  const front = useRef<THREE.Group>(null);
  const back = useRef<THREE.Group>(null);
  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);
  const lid = useRef<THREE.Group>(null);
  const root = useRef<THREE.Group>(null);
  const waste = useRef<THREE.Mesh>(null);

  const dieGeo = useMemo(() => {
    const c: [number, number][] = [
      [-W / 2, -D / 2 - H], [W / 2, -D / 2 - H], [W / 2, -D / 2], [W / 2 + H, -D / 2],
      [W / 2 + H, D / 2], [W / 2, D / 2], [W / 2, D / 2 + H + D], [-W / 2, D / 2 + H + D],
      [-W / 2, D / 2], [-W / 2 - H, D / 2], [-W / 2 - H, -D / 2], [-W / 2, -D / 2],
    ];
    const pts = c.flatMap((p, i) => {
      const n = c[(i + 1) % c.length];
      return [new THREE.Vector3(p[0], 0.006, p[1]), new THREE.Vector3(n[0], 0.006, n[1])];
    });
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  useFrame(() => {
    const p = progressRef.current ?? 0;
    const mats = getMaterials(art);
    const punch = range(p, 0.48, 0.66);
    const fold = easeOut(range(p, 0.68, 0.95));
    mats.print.opacity = range(p, 0.1, 0.3);
    mats.foil.opacity = range(p, 0.3, 0.48);
    mats.die.opacity = punch > 0 && punch < 1 ? 1 : 0;
    mats.waste.opacity = 1 - punch;
    if (waste.current) waste.current.visible = punch < 1;

    const f = fold * (Math.PI / 2);
    if (front.current) front.current.rotation.x = -f;
    if (back.current) back.current.rotation.x = f;
    if (left.current) left.current.rotation.z = -f;
    if (right.current) right.current.rotation.z = f;
    if (lid.current) lid.current.rotation.x = easeOut(range(p, 0.85, 1)) * (Math.PI / 2);
    if (root.current) {
      root.current.rotation.x = -1.05 + fold * 0.75;
      root.current.rotation.y = -0.4 + fold * 0.9 + p * 0.5;
      root.current.position.y = fold * 0.55;
    }
  });

  const panel = (w: number, d: number, printed = true) => (
    <>
      <mesh material={m.blank} castShadow receiveShadow>
        <boxGeometry args={[w, T, d]} />
      </mesh>
      {printed && (
        <mesh material={m.print} position={[0, T / 2 + 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[w, d]} />
        </mesh>
      )}
    </>
  );

  return (
    <group ref={root} rotation={[-1.05, -0.4, 0]} scale={0.95}>
      {panel(W, D, false)}
      <group ref={front} position={[0, 0, -D / 2]}>
        <group position={[0, 0, -H / 2]}>
          {panel(W, H)}
          <mesh material={m.foil} position={[-W * 0.18, T / 2 + 0.003, -H * 0.05]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[W * 0.4, 0.12]} />
          </mesh>
        </group>
      </group>
      <group ref={back} position={[0, 0, D / 2]}>
        <group position={[0, 0, H / 2]}>{panel(W, H)}</group>
        <group ref={lid} position={[0, 0, H]}>
          <group position={[0, 0, D / 2]}>{panel(W, D)}</group>
        </group>
      </group>
      <group ref={left} position={[-W / 2, 0, 0]}>
        <group position={[-H / 2, 0, 0]}>{panel(H, D)}</group>
      </group>
      <group ref={right} position={[W / 2, 0, 0]}>
        <group position={[H / 2, 0, 0]}>{panel(H, D)}</group>
      </group>
      <mesh ref={waste} material={m.waste} position={[0, -T, D / 2]} receiveShadow>
        <boxGeometry args={[W + 2 * H + 0.4, T, D * 2 + H * 2 + 0.4]} />
      </mesh>
      <lineSegments geometry={dieGeo} material={m.die} ref={(l) => void l?.computeLineDistances()} />
    </group>
  );
}

/** Own canvas for the packaging section. Draws only when scroll progress changes (on-demand). */
export default function BoxFoldScene({ progressRef, invalidateRef }: { progressRef: RefObject<number>; invalidateRef: RefObject<() => void> }) {
  return (
    <div className="h-full w-full">
      <Canvas
        shadows
        dpr={[1, 2]}
        frameloop="demand"
        camera={{ position: [0, 3.2, 5.2], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ invalidate }) => {
          invalidateRef.current = invalidate;
          invalidate();
        }}
        role="img"
        aria-label="A flat board sheet is printed, foiled, die-cut and folded into a box as you scroll"
      >
        <BoxNet progressRef={progressRef} />
        <Stage shadowY={-1.4} shadowOpacity={0.5} />
      </Canvas>
    </div>
  );
}
