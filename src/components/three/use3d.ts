"use client";

import { useSyncExternalStore } from "react";
import { shouldUseStatic } from "./useCanvasVisibility";

/** Desktop + WebGL + motion allowed → the hero 3D scene runs; otherwise the static metal artwork. */
const QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
let capable: boolean | null = null;

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}
function getSnapshot() {
  capable ??= !shouldUseStatic();
  return capable && window.matchMedia(QUERY).matches;
}

export function useScene3d(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
