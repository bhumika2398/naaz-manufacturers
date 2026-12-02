import Image from "next/image";
import type { ArtKind } from "@/types";
import { cn } from "@/lib/utils";
import { ProductArt } from "./ProductArt";

/** Real photo (monochrome, colour on hover) when supplied; refined illustration otherwise. */
export function ProductMedia({
  photo,
  art,
  tone = "light",
  alt,
  sizes,
  className,
  priority,
}: {
  photo?: string;
  art: ArtKind;
  tone?: "light" | "dark";
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("photo-hover relative overflow-hidden bg-white", className)}>
      {photo ? <Image src={photo} alt={alt} fill sizes={sizes} priority={priority} className="photo-dark object-cover" /> : <ProductArt kind={art} tone={tone} title={alt} />}
    </div>
  );
}
