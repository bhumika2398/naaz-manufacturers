import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Static "dark brushed metal with orange rim light" artwork, drawn in SVG.
 * Used for page headers, the mobile hero and the CTA band — so no page is ever without a hero image.
 * (The only gradients on the site: metal shading and orange rim-light glows.)
 */

/** Gear outline: square-ish chunky teeth. */
/** Round every computed coordinate so server and browser render identical markup (no hydration drift). */
const r2 = (n: number) => Math.round(n * 100) / 100;

function gearPath(cx: number, cy: number, r: number, teeth: number, depth: number): string {
  const step = (Math.PI * 2) / teeth;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const q = [
      [r - depth, a],
      [r, a + step * 0.12],
      [r, a + step * 0.5],
      [r - depth, a + step * 0.62],
    ];
    q.forEach(([rr, aa]) => pts.push(`${r2(cx + Math.cos(aa) * rr)},${r2(cy + Math.sin(aa) * rr)}`));
  }
  return `M${pts.join("L")}Z`;
}

function Gear({ cx, cy, r, teeth, depth, rot = 0, fill, rim }: { cx: number; cy: number; r: number; teeth: number; depth: number; rot?: number; fill: string; rim: string }) {
  return (
    <g transform={`rotate(${rot} ${cx} ${cy})`}>
      <path d={gearPath(cx, cy, r, teeth, depth)} fill={fill} />
      <path d={gearPath(cx, cy, r, teeth, depth)} fill="none" stroke={rim} strokeWidth={3} />
      <circle cx={cx} cy={cy} r={r2(r * 0.72)} fill="none" stroke="#000" strokeOpacity={0.55} strokeWidth={r2(r * 0.05)} />
      <circle cx={cx} cy={cy} r={r2(r * 0.46)} fill={fill} stroke={rim} strokeWidth={2} strokeOpacity={0.7} />
      <circle cx={cx} cy={cy} r={r2(r * 0.2)} fill="#050505" stroke="#2a2a2e" strokeWidth={3} />
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i / 6) * Math.PI * 2;
        return <circle key={i} cx={r2(cx + Math.cos(a) * r * 0.58)} cy={r2(cy + Math.sin(a) * r * 0.58)} r={r2(r * 0.06)} fill="#050505" />;
      })}
    </g>
  );
}

export function MetalGears({ className, title }: { className?: string; title?: string }) {
  const uid = useId().replace(/:/g, "");
  const metal = `url(#m${uid})`;
  const rim = `url(#r${uid})`;
  return (
    <svg
      viewBox="0 0 800 640"
      className={cn("h-full w-full", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      preserveAspectRatio="xMaxYMid slice"
    >
      <defs>
        <linearGradient id={`m${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b3b40" />
          <stop offset="0.45" stopColor="#141416" />
          <stop offset="1" stopColor="#2c2c31" />
        </linearGradient>
        <linearGradient id={`r${uid}`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F26B1D" />
          <stop offset="0.5" stopColor="#F26B1D" stopOpacity="0.25" />
          <stop offset="1" stopColor="#F26B1D" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`g${uid}`} cx="0.75" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#F26B1D" stopOpacity="0.5" />
          <stop offset="1" stopColor="#F26B1D" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="640" fill={`url(#g${uid})`} />
      <Gear cx={250} cy={190} r={170} teeth={20} depth={42} rot={6} fill={metal} rim={rim} />
      <Gear cx={620} cy={420} r={300} teeth={26} depth={58} rot={-4} fill={metal} rim={rim} />
      <Gear cx={150} cy={560} r={150} teeth={18} depth={36} rot={12} fill={metal} rim={rim} />
    </svg>
  );
}

/** Chunky metal "X" mark with orange rim light — for the orange CTA band. */
export function MetalMark({ className, title }: { className?: string; title?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 520 520" className={cn("h-full w-full", className)} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <defs>
        <linearGradient id={`k${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a4a50" />
          <stop offset="0.5" stopColor="#17171a" />
          <stop offset="1" stopColor="#0B0E14" />
        </linearGradient>
        <linearGradient id={`e${uid}`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd2bd" stopOpacity="0.9" />
          <stop offset="1" stopColor="#F26B1D" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="270" cy="500" rx="190" ry="14" fill="#000" opacity="0.28" />
      <g transform="rotate(45 260 250)">
        <rect x="40" y="170" width="440" height="160" rx="10" fill={`url(#k${uid})`} />
        <rect x="40" y="170" width="440" height="160" rx="10" fill="none" stroke={`url(#e${uid})`} strokeWidth="4" />
        <rect x="180" y="30" width="160" height="440" rx="10" fill={`url(#k${uid})`} />
        <rect x="180" y="30" width="160" height="440" rx="10" fill="none" stroke={`url(#e${uid})`} strokeWidth="4" />
      </g>
    </svg>
  );
}
