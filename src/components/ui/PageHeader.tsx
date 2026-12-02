import type { ReactNode } from "react";
import { MetalGears } from "./MetalArt";
import { ProductArt } from "./ProductArt";
import { SectionHead } from "./SectionHead";
import { TiltImage } from "./TiltImage";
import type { ArtKind } from "@/types";

/**
 * Inner-page header: black, with an image on the right so no page is ever bare.
 * With `art` the product illustration sits in a card that tilts toward the cursor on hover;
 * without it, the brushed-metal gears fill the right side.
 */
export function PageHeader({ eyebrow, title, lede, sku, art }: { eyebrow: string; title: readonly string[]; lede?: ReactNode; sku: string; art?: ArtKind }) {
  return (
    <section className="relative overflow-hidden border-b border-edge bg-ink pt-36 pb-10 text-white md:pt-44 md:pb-24">
      {!art && (
        <>
          <div aria-hidden className="absolute inset-y-0 right-0 w-full opacity-40 md:w-[58%] md:opacity-100">
            <MetalGears />
          </div>
          <div aria-hidden className="absolute inset-0 bg-linear-to-r from-ink via-ink/80 to-transparent" />
        </>
      )}
      <div aria-hidden className="orange-glow absolute top-1/2 right-[-8%] hidden aspect-square w-[620px] -translate-y-1/2 opacity-60 lg:block" />
      <div className="wrap grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionHead as="h1" tone="dark" eyebrow={eyebrow} title={title} lede={lede} />
          <p className="mono mt-10 inline-block border border-edge px-3 py-2 text-[0.65rem] text-mist">{sku}</p>
        </div>
        {art && (
          <div className="lg:col-span-5">
            <TiltImage className="mx-auto aspect-[4/3] max-w-xl">
              <div className="h-full w-full overflow-hidden rounded-[14px] border border-edge bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
                <ProductArt tone="dark" kind={art} title={`${eyebrow} illustration`} className="bg-surface" />
              </div>
            </TiltImage>
          </div>
        )}
      </div>
    </section>
  );
}
