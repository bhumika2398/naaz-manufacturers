import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { BarcodeSolutions } from "@/components/sections/BarcodeSolutions";
import { CapabilitiesAccordion } from "@/components/sections/CapabilitiesAccordion";
import { MaterialsSwatches } from "@/components/sections/MaterialsSwatches";
import { PackagingSteps } from "@/components/sections/PackagingSteps";
import { QuoteCta } from "@/components/sections/QuoteCta";
import { AddBoxStyle } from "@/components/ui/AddBoxStyle";
import { Faq } from "@/components/ui/Faq";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProductArt } from "@/components/ui/ProductArt";
import { SectionHead } from "@/components/ui/SectionHead";
import { TiltImage } from "@/components/ui/TiltImage";
import { ARTWORK_CHECKLIST, BOARDS, BOX_STYLES, FINISHES_INFO, PACKAGING_FAQ } from "@/data/packaging";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Box manufacturing, offset printing, foiling & punching in Bengaluru",
  description: `${SITE.name}: custom box manufacturing in Bengaluru with offset printing, foiling and punching, plus barcode label, ribbon and printer set-ups.`,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Packaging & services" sku="BX-5010 · OP-6000" title={["Custom boxes.", "Printed right."]} lede="Offset printing, foiling and punching — made to your size, from a few boxes to regular runs." art="box" />
      <CapabilitiesAccordion number="01" />

      {/* Box styles */}
      <section aria-labelledby="styles-heading" className="section-y bg-white">
        <div className="wrap">
          <SectionHead id="styles-heading" number="02" eyebrow="Box styles" title={["Pick a style,", "we make it to size"]} lede="Common styles to start from. Add the ones you like to your quote basket." />
          <ul className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BOX_STYLES.map((b) => (
              <li key={b.id}>
                <div className="card card-lift flex h-full flex-col p-5">
                  <TiltImage max={7} className="aspect-[4/3]">
                    <div className="h-full overflow-hidden rounded-[10px] bg-surface">
                      <ProductArt tone="dark" kind="box" title={`${b.label} illustration`} />
                    </div>
                  </TiltImage>
                  <h3 className="mt-5 text-lg font-semibold tracking-[-0.01em]">{b.label}</h3>
                  <p className="mono mt-1 text-[0.65rem] text-orange-text">{b.use}</p>
                  <p className="mt-2 text-[0.95rem] text-muted">{b.note}</p>
                  <div className="mt-auto pt-5">
                    <AddBoxStyle id={b.id} label={b.label} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className="mono mt-6 text-[0.65rem] text-muted">Examples shown — exact styles and sizes confirmed with your quote.</p>
        </div>
      </section>

      <PackagingSteps number="03" />

      {/* Boards, finishes, artwork */}
      <section aria-labelledby="spec-heading" className="section-y bg-snow">
        <div className="wrap grid gap-9 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHead id="spec-heading" number="04" eyebrow="Boards & finishes" title={["Choose the board,", "then the finish"]} />
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="mono text-orange-text">Board</h3>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {BOARDS.map((b) => (
                    <li key={b.name} className="py-4">
                      <p className="font-semibold">{b.name}</p>
                      <p className="mt-1 text-[0.95rem] text-muted">{b.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mono text-orange-text">Finish</h3>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {FINISHES_INFO.map((b) => (
                    <li key={b.name} className="py-4">
                      <p className="font-semibold">{b.name}</p>
                      <p className="mt-1 text-[0.95rem] text-muted">{b.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-[14px] bg-ink p-8 text-white">
              <p className="mono text-orange">Artwork checklist</p>
              <h3 className="mt-3 text-2xl font-light tracking-[-0.02em]">Getting your files ready</h3>
              <ul className="mt-6 space-y-3">
                {ARTWORK_CHECKLIST.map((a) => (
                  <li key={a} className="flex items-start gap-3 text-[0.95rem] font-light text-mist">
                    <Check className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden /> {a}
                  </li>
                ))}
              </ul>
              <Link href="/contact?product=custom-boxes" className="link-draw mt-8 inline-flex min-h-11 items-center text-sm font-medium">
                Upload artwork with your quote →
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <BarcodeSolutions number="05" />
      <MaterialsSwatches number="06" />

      <section aria-labelledby="pfaq-heading" className="section-y bg-white">
        <div className="wrap grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead id="pfaq-heading" number="07" eyebrow="Questions" title={["Packaging", "FAQ"]} />
          </div>
          <div className="lg:col-span-8">
            <Faq items={PACKAGING_FAQ} />
          </div>
        </div>
      </section>
      <QuoteCta />
    </>
  );
}
