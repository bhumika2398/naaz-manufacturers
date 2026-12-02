"use client";

import { useEffect, useRef, useState } from "react";

/** Whether a canvas wrapper is on-screen, so scenes stop rendering when hidden. */
export function useCanvasVisibility<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, visible };
}

/** True when 3D should be skipped: reduced motion, low memory or no WebGL. */
export function shouldUseStatic(): boolean {
  if (typeof window === "undefined") return true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  const nav = navigator as Navigator & { deviceMemory?: number };
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 4) return true;
  try {
    const c = document.createElement("canvas");
    return !(c.getContext("webgl2") ?? c.getContext("webgl"));
  } catch {
    return true;
  }
}
