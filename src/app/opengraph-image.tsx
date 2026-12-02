import { ImageResponse } from "next/og";

export const alt = "Naaz Manufacturers — Labels, barcodes and packaging, made right. Bengaluru.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0B0E14", color: "#FFFFFF" }}>
      <div style={{ display: "flex", fontSize: 22, letterSpacing: 5, color: "#F26B1D" }}>LABELS · BARCODE · PACKAGING — BENGALURU</div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 1.02, letterSpacing: -3 }}>
        <span>Labels, barcodes</span>
        <span>and packaging,</span>
        <span style={{ color: "#F26B1D" }}>made right.</span>
      </div>
      <div style={{ display: "flex", fontSize: 30, letterSpacing: 2 }}>NAAZ MANUFACTURERS</div>
    </div>,
    size,
  );
}
