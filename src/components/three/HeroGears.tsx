"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { Stage } from "./Stage";

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const damp = THREE.MathUtils.damp;

/** Chunky square-tooth gear: extruded, bevelled, with a bored hub, spokes-style holes and a raised rim. */
function gearGeometry(teeth: number, radius: number, depth: number, thickness: number) {
  const s = new THREE.Shape();
  const root = radius - depth;
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts: [number, number][] = [
      [root, a],
      [radius, a + step * 0.1],
      [radius, a + step * 0.5],
      [root, a + step * 0.6],
    ];
    pts.forEach(([r, ang], j) => {
      const x = Math.cos(ang) * r;
      const y = Math.sin(ang) * r;
      if (i === 0 && j === 0) s.moveTo(x, y);
      else s.lineTo(x, y);
    });
  }
  s.closePath();
  const bore = new THREE.Path();
  bore.absarc(0, 0, radius * 0.2, 0, Math.PI * 2, true);
  s.holes.push(bore);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const h = new THREE.Path();
    h.absarc(Math.cos(a) * radius * 0.58, Math.sin(a) * radius * 0.58, radius * 0.1, 0, Math.PI * 2, true);
    s.holes.push(h);
  }
  const geo = new THREE.ExtrudeGeometry(s, { depth: thickness, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 4, curveSegments: 28 });
  geo.center();
  return geo;
}

interface GearSpec {
  teeth: number;
  radius: number;
  depth: number;
  thickness: number;
  position: [number, number, number];
  /** Rotation speed per scrolled pixel (sign = direction; ratios keep meshed gears coherent). */
  spin: number;
  phase: number;
}

const GEARS: GearSpec[] = [
  { teeth: 26, radius: 2.6, depth: 0.5, thickness: 0.7, position: [1.3, -0.5, 0], spin: 0.0016, phase: 0.1 },
  { teeth: 20, radius: 1.5, depth: 0.38, thickness: 0.7, position: [-1.7, 1.7, -0.4], spin: -0.0021, phase: 0.2 },
  { teeth: 16, radius: 1.2, depth: 0.32, thickness: 0.6, position: [-1.5, -2.2, 0.2], spin: -0.0026, phase: 0.35 },
];

function Gear({ spec, innerRef }: { spec: GearSpec; innerRef: RefObject<THREE.Mesh | null> }) {
  const geo = useMemo(() => gearGeometry(spec.teeth, spec.radius, spec.depth, spec.thickness), [spec]);
  return (
    <mesh ref={innerRef} geometry={geo} position={spec.position} castShadow receiveShadow>
      <meshStandardMaterial color="#2a2a2f" metalness={1} roughness={0.3} envMapIntensity={1.3} />
    </mesh>
  );
}

/**
 * Hero object: dark brushed-metal gears + a heavy ring under orange rim lights.
 * STILL at rest. It moves only (1) in the 1.2s load intro (gears spin in), (2) while the page scrolls
 * (the gears turn with scroll position and stop the moment you stop), and (3) as a parallax tilt
 * while the cursor is over it, returning to rest on leave. Renders on demand.
 */
function Cluster({ tilt }: { tilt: RefObject<{ x: number; y: number }> }) {
  const group = useRef<THREE.Group>(null);
  const g0 = useRef<THREE.Mesh>(null);
  const g1 = useRef<THREE.Mesh>(null);
  const g2 = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);
  const intro = useRef(0);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const dt = Math.min(delta, 1 / 30);
    let moving = false;
    if (intro.current < 1) {
      intro.current = Math.min(1, intro.current + dt / 1.2);
      moving = true;
    }
    const e = easeOut(intro.current);
    const scroll = window.scrollY;

    // Group: parallax tilt + slight drift with scroll
    const ty = -0.35 + (tilt.current?.x ?? 0) * 0.3 - (1 - e) * 1.0 + Math.min(scroll, 900) * 0.0004;
    const tx = 0.12 + (tilt.current?.y ?? 0) * 0.16;
    const py = Math.min(scroll, 900) * 0.0016;
    g.rotation.y = damp(g.rotation.y, ty, 7, dt);
    g.rotation.x = damp(g.rotation.x, tx, 7, dt);
    g.position.y = damp(g.position.y, py, 7, dt);
    g.scale.setScalar(0.001 + e * 0.999);
    if (Math.abs(g.rotation.y - ty) > 5e-4 || Math.abs(g.rotation.x - tx) > 5e-4 || Math.abs(g.position.y - py) > 5e-4) moving = true;

    // Gears: scroll-driven rotation + spin-in during the intro
    [g0, g1, g2].forEach((ref, i) => {
      const m = ref.current;
      if (!m) return;
      const spec = GEARS[i];
      const target = spec.phase + scroll * spec.spin + (1 - e) * Math.PI * (i % 2 ? -1.2 : 1.2);
      m.rotation.z = damp(m.rotation.z, target, 9, dt);
      if (Math.abs(m.rotation.z - target) > 5e-4) moving = true;
    });
    if (ring.current) {
      const target = scroll * 0.0006;
      ring.current.rotation.z = damp(ring.current.rotation.z, target, 9, dt);
      if (Math.abs(ring.current.rotation.z - target) > 5e-4) moving = true;
    }
    if (moving) state.invalidate();
  });

  return (
    <group ref={group} position={[1.2, 0, 0]} scale={0.001}>
      <Gear spec={GEARS[0]} innerRef={g0} />
      <Gear spec={GEARS[1]} innerRef={g1} />
      <Gear spec={GEARS[2]} innerRef={g2} />
      <mesh ref={ring} position={[1.3, -0.5, 0.5]} castShadow>
        <torusGeometry args={[3.1, 0.13, 28, 180, Math.PI * 1.15]} />
        <meshStandardMaterial color="#9a9aa2" metalness={1} roughness={0.2} />
      </mesh>
    </group>
  );
}

export default function HeroGears() {
  const ref = useRef<HTMLDivElement>(null);
  const tilt = useRef({ x: 0, y: 0 });
  const invalidateRef = useRef<() => void>(() => {});

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tilt.current.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      tilt.current.y = ((e.clientY - r.top) / r.height) * 2 - 1;
      invalidateRef.current();
    };
    const leave = () => {
      tilt.current.x = 0;
      tilt.current.y = 0;
      invalidateRef.current();
    };
    const onScroll = () => invalidateRef.current();
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className="h-full w-full">
      <Canvas
        shadows
        dpr={[1, 2]}
        frameloop="demand"
        camera={{ position: [0, 0, 10], fov: 36 }}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ invalidate }) => {
          invalidateRef.current = invalidate;
          invalidate();
        }}
        role="img"
        aria-label="Dark brushed-metal gears lit with orange rim light"
      >
        <Cluster tilt={tilt} />
        <Stage shadowY={-4} shadowOpacity={0} />
      </Canvas>
    </div>
  );
}
