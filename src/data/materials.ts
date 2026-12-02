import type { Finish } from "@/types";

export const FINISHES: Finish[] = [
  { id: "matte", name: "Matte", note: "Soft, no glare. Easy to scan and write on.", roughness: 0.85, metalness: 0, color: "#17171A" },
  { id: "gloss", name: "Gloss", note: "Deep colour with a mirror-like sheen.", roughness: 0.12, metalness: 0, color: "#0B0B0D" },
  { id: "foil", name: "Foil", note: "Metallic accent for logos and premium packs.", roughness: 0.25, metalness: 1, color: "#C8CBD0" },
  { id: "kraft", name: "Kraft", note: "Natural brown board, honest look.", roughness: 0.95, metalness: 0, color: "#B48A5A" },
];

export const SWATCH_COLORS = [
  { name: "Black", value: "#17171A" },
  { name: "Orange", value: "#F26B1D" },
  { name: "White", value: "#F7F8FA" },
  { name: "Steel", value: "#8E9299" },
] as const;

/** TODO: verify with client — which stocks are regularly carried. */
export const MATERIALS = [
  { name: "Chromo paper", use: "General barcode & product labels", tone: "#F4F1EA" },
  { name: "Direct thermal", use: "Shipping & weighing labels", tone: "#FFFFFF" },
  { name: "Polyester (PET)", use: "Water & heat resistant", tone: "#E2E4E1" },
  { name: "Kraft board", use: "Natural boxes and tags", tone: "#B48A5A" },
  { name: "Duplex board", use: "Printed cartons", tone: "#ECE7DC" },
  { name: "Foil", use: "Accents on boxes and tags", tone: "#C8CBD0" },
] as const;
