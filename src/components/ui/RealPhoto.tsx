import Image from "next/image";
import { cn } from "@/lib/utils";
import { REAL_PHOTOS, type RealPhotoSlot } from "@/lib/media";

/**
 * Slot for the owner's real photos — shown in refined monochrome with colour on hover.
 * Until a file is set in `src/lib/media.ts`, a bold illustrated placeholder is shown (never a broken link).
 */
export function RealPhoto({ slot, alt, className, sizes }: { slot: RealPhotoSlot; alt: string; className?: string; sizes: string }) {
  const src: string = REAL_PHOTOS[slot];
  return (
    <div className={cn("photo-hover relative overflow-hidden border border-ink bg-white", className)}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} className="photo-dark object-cover" />
      ) : (
        <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label={`${alt} (photo coming soon)`}>
          <rect width="400" height="500" fill="var(--color-white)" />
          <rect x="0" y="0" width="400" height="120" fill="var(--color-ink)" />
          <rect x="32" y="44" width="150" height="32" fill="var(--color-orange)" />
          {[190, 280, 370].map((y, row) => (
            <g key={y}>
              <rect x="32" y={y + 54} width="336" height="6" fill="var(--color-ink)" />
              {Array.from({ length: 5 }).map((_, i) => (
                <g key={i}>
                  <rect x={40 + i * 66} y={y} width="50" height="50" fill={row === 1 && i === 2 ? "var(--color-orange)" : "var(--color-snow)"} stroke="var(--color-ink)" strokeWidth="3" />
                  <rect x={58 + i * 66} y={y + 18} width="14" height="14" fill="var(--color-ink)" />
                </g>
              ))}
            </g>
          ))}
          <text x="32" y="476" fontFamily="var(--font-mono)" fontSize="13" letterSpacing="2" fill="var(--color-ink)">
            OWNER PHOTO · COMING SOON
          </text>
        </svg>
      )}
    </div>
  );
}
