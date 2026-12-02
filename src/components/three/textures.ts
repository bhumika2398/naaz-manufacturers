"use client";

import * as THREE from "three";

/** Deterministic bar widths so the barcode is identical on every render. */
function bars(seed: number, count = 46): number[] {
  const out: number[] = [];
  let s = seed;
  for (let i = 0; i < count; i++) {
    s = (s * 9301 + 49297) % 233280;
    out.push(1 + Math.floor((s / 233280) * 3));
  }
  return out;
}

function drawBarcode(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, seed: number) {
  const widths = bars(seed);
  const unit = w / (widths.reduce((a, b) => a + b, 0) * 2);
  let cx = x;
  widths.forEach((bw, i) => {
    if (i % 2 === 0) ctx.fillRect(cx, y, bw * unit, h);
    cx += bw * unit * 2;
  });
}

const cache = new Map<string, THREE.CanvasTexture>();

/** Printed box artwork (dark board, orange band, white type + barcode). */
export function boxArtTexture(ground = "#141416", accent = "#F26B1D"): THREE.CanvasTexture {
  const key = `box-${ground}-${accent}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 0, 1024, 1024);
  ctx.fillStyle = accent;
  ctx.fillRect(0, 760, 1024, 264);
  ctx.fillStyle = "#F7F8FA";
  ctx.font = "300 150px sans-serif";
  ctx.fillText("Naaz", 90, 330);
  ctx.fillText("Packs", 90, 480);
  ctx.font = "500 38px monospace";
  ctx.fillText("BX-5010 · BENGALURU", 90, 640);
  ctx.fillStyle = "#0B0E14";
  drawBarcode(ctx, 620, 820, 320, 150, 7);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  cache.set(key, tex);
  return tex;
}
