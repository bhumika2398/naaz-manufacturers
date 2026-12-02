import type { CSSProperties } from "react";
import type { ArtKind } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Clean, flat product illustrations drawn on the surface colour.
 * Shown until the owner adds real photos (see MEDIA_GUIDE.md).
 */
/** Fill / ink come from CSS variables so one drawing works on light and dark backgrounds (tone prop). */
const INK = "var(--art-ink, var(--color-ink))";
const PAPER = "var(--art-fill, #FFFFFF)";
const RULE = "var(--color-line)";
const ACC = "var(--color-orange)";
const CORE = "#A77B4F";

/** Deterministic barcode bars. */
function Bars({ x, y, w, h, seed = 3 }: { x: number; y: number; w: number; h: number; seed?: number }) {
  const out: { x: number; w: number }[] = [];
  let s = seed;
  let cx = x;
  while (cx < x + w - 4) {
    s = (s * 9301 + 49297) % 233280;
    const bw = 1.5 + Math.floor((s / 233280) * 4);
    out.push({ x: cx, w: bw });
    cx += bw * 2.1;
  }
  return (
    <g fill={INK}>
      {out.map((b) => (
        <rect key={b.x} x={b.x} y={y} width={b.w} height={h} />
      ))}
    </g>
  );
}

function Label({ x, y, w = 92, h = 46, seed = 5, rotate = 0 }: { x: number; y: number; w?: number; h?: number; seed?: number; rotate?: number }) {
  return (
    <g transform={`rotate(${rotate} ${x + w / 2} ${y + h / 2})`}>
      <rect x={x} y={y} width={w} height={h} rx={6} fill={PAPER} stroke={INK} strokeWidth={1} />
      <Bars x={x + 10} y={y + 8} w={w - 20} h={h - 22} seed={seed} />
      <rect x={x + 10} y={y + h - 10} width={30} height={3} fill={INK} />
      <rect x={x + w - 18} y={y + h - 11} width={8} height={5} fill={ACC} />
    </g>
  );
}

function Shadow({ cx = 200, cy = 262, rx = 150 }: { cx?: number; cy?: number; rx?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={9} fill={INK} opacity={0.08} />;
}

const ART: Record<ArtKind, () => React.ReactNode> = {
  "label-roll": () => (
    <>
      <Shadow />
      <path d="M150 248 L340 248 L340 232 L150 232 Z" fill="#E6E8EE" />
      <Label x={210} y={186} seed={7} rotate={-8} />
      <circle cx={140} cy={160} r={92} fill={PAPER} stroke={INK} />
      <circle cx={140} cy={160} r={70} fill="none" stroke={RULE} />
      <circle cx={140} cy={160} r={36} fill={CORE} />
      <circle cx={140} cy={160} r={28} fill="var(--color-white)" />
      <path d="M140 68 A92 92 0 0 1 232 160" stroke={ACC} strokeWidth={2} fill="none" />
    </>
  ),
  stickers: () => (
    <>
      <Shadow />
      <rect x={70} y={60} width={260} height={190} rx={8} fill={PAPER} stroke={INK} />
      <circle cx={140} cy={125} r={42} fill={ACC} />
      <circle cx={255} cy={120} r={36} fill="var(--color-ink)" />
      <rect x={110} y={185} width={180} height={44} rx={22} fill="none" stroke={INK} strokeDasharray="5 4" />
      <text x={200} y={213} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={18} fill={INK}>your brand</text>
    </>
  ),
  tag: () => (
    <>
      <Shadow />
      <g transform="rotate(-8 200 150)">
        <path d="M150 70 L200 40 L250 70 L250 250 L150 250 Z" fill={PAPER} stroke={INK} />
        <circle cx={200} cy={70} r={8} fill="var(--color-white)" stroke={INK} />
        <path d="M200 62 C 210 20, 250 20, 270 30" stroke={INK} fill="none" />
        <rect x={165} y={110} width={70} height={6} fill={INK} />
        <rect x={165} y={124} width={46} height={4} fill={RULE} />
        <Bars x={165} y={180} w={70} h={44} seed={11} />
      </g>
    </>
  ),
  "thermal-roll": () => (
    <>
      <Shadow />
      <path d="M150 232 h120 v28 h-120 z" fill="#FFFFFF" stroke={RULE} />
      {[238, 246, 254].map((y, i) => (
        <rect key={y} x={160} y={y} width={60 - i * 12} height={3} fill={INK} opacity={0.5} />
      ))}
      <circle cx={200} cy={150} r={88} fill="#FFFFFF" stroke={INK} />
      <circle cx={200} cy={150} r={60} fill="none" stroke={RULE} />
      <circle cx={200} cy={150} r={16} fill={CORE} />
      <circle cx={200} cy={150} r={10} fill="var(--color-white)" />
    </>
  ),
  ribbon: () => (
    <>
      <Shadow />
      <circle cx={160} cy={150} r={84} fill="#1D1C1A" />
      <circle cx={160} cy={150} r={60} fill="none" stroke="#3a3936" />
      <circle cx={160} cy={150} r={22} fill="#D8D2C4" />
      <path d="M244 150 L330 210 L330 230 L236 166 Z" fill="#2A2926" />
      <text x={330} y={110} textAnchor="end" fontFamily="var(--font-mono)" fontSize={11} fill={INK} letterSpacing={1}>WAX · RESIN</text>
    </>
  ),
  printer: () => (
    <>
      <Shadow />
      <rect x={95} y={110} width={210} height={120} rx={22} fill="#1D1C1A" />
      <rect x={115} y={95} width={170} height={40} rx={18} fill="#2A2926" />
      <rect x={130} y={140} width={110} height={8} rx={4} fill="#3a3936" />
      <rect x={265} y={190} width={22} height={7} fill={ACC} />
      <Label x={150} y={210} w={100} h={50} seed={9} />
    </>
  ),
  box: () => (
    <>
      <Shadow />
      <path d="M110 105 L200 70 L290 105 L290 225 L200 260 L110 225 Z" fill="#FFFFFF" stroke={INK} />
      <path d="M110 105 L200 140 L290 105 M200 140 L200 260" stroke={INK} fill="none" />
      {/* Front-left face: accent band + brand mark (sheared to sit on the face) */}
      <g transform="matrix(1 0.389 0 1 0 0)">
        <rect x={124} y={110} width={62} height={18} fill={ACC} />
        <rect x={124} y={80} width={40} height={6} fill={INK} />
      </g>
      {/* Front-right face: barcode */}
      <g transform="matrix(1 -0.389 0 1 0 0)">
        <Bars x={214} y={260} w={60} h={26} seed={4} />
      </g>
    </>
  ),
  sheet: () => (
    <>
      <Shadow />
      <rect x={70} y={55} width={260} height={190} fill={PAPER} stroke={INK} />
      <rect x={110} y={85} width={180} height={120} fill={ACC} />
      <text x={200} y={155} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={30} fill={PAPER}>Your brand</text>
      {["var(--color-orange)", "var(--color-surface)", "var(--color-ink)", INK].map((c, i) => (
        <rect key={i} x={80 + i * 12} y={222} width={9} height={9} fill={c} />
      ))}
    </>
  ),
  foil: () => (
    <>
      <Shadow />
      <rect x={80} y={65} width={240} height={180} rx={4} fill="var(--color-ink)" />
      <text x={200} y={162} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={36} fill="#C9A24A">Your brand</text>
      <rect x={140} y={180} width={120} height={2} fill="#C9A24A" />
    </>
  ),
  die: () => (
    <>
      <Shadow />
      <path
        d="M165 45 h70 v55 h60 v80 h-60 v70 h-70 v-70 h-60 v-80 h60 Z"
        fill={PAPER}
        stroke={ACC}
        strokeWidth={1.5}
        strokeDasharray="7 5"
      />
      <path d="M165 100 h70 M165 180 h70 M165 45 v0" stroke={INK} strokeOpacity={0.7} strokeDasharray="2 4" />
      <rect x={172} y={192} width={56} height={14} fill={ACC} />
      <rect x={175} y={60} width={50} height={4} fill={INK} />
      <rect x={175} y={70} width={30} height={3} fill={INK} opacity={0.6} />
    </>
  ),
};

export function ProductArt({ kind, className, title, tone = "light" }: { kind: ArtKind; className?: string; title?: string; tone?: "light" | "dark" }) {
  return (
    <svg
      viewBox="0 0 400 300"
      style={tone === "dark" ? ({ "--art-fill": "#232327", "--art-ink": "#F7F8FA" } as CSSProperties) : undefined}
      className={cn("h-full w-full", tone === "dark" ? "bg-surface" : "bg-snow", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      preserveAspectRatio="xMidYMid meet"
    >
      {ART[kind]()}
    </svg>
  );
}
