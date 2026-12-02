import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import { BARCODE_STEPS } from "@/data/process";
import { whatsappLink } from "@/lib/constants";

/** 04 Barcode solutions — label + ribbon + printer as an equation on a black block. */
export function BarcodeSolutions({ number = "04" }: { number?: string }) {
  const wa = whatsappLink("Hello Naaz Manufacturers, I need help matching labels/ribbon to my printer: ");
  return (
    <section aria-labelledby="bs-heading" className="section-y border-b border-ink bg-ink text-white">
      <div className="wrap">
        <SectionHead id="bs-heading" tone="dark" number={number} eyebrow="Barcode solutions" title={["Label + ribbon + printer.", "Matched."]} lede="Smudged or faded barcodes usually come from a mismatch. We fix that first." />
        <ol className="mt-8 grid border border-white md:grid-cols-3">
          {BARCODE_STEPS.map((s, i) => (
            <li key={s.number} className="relative border-white p-6 not-last:border-b md:p-8 md:not-last:border-r md:not-last:border-b-0">
              <p className="font-sans text-7xl leading-none font-semibold">{s.number}</p>
              <h3 className="mt-6 text-3xl">{s.title}</h3>
              <p className="mt-2 max-w-[36ch] text-mist">{s.body}</p>
              {i < BARCODE_STEPS.length - 1 && (
                <span aria-hidden className="absolute top-6 right-6 font-sans text-4xl font-semibold text-orange md:-right-5 md:z-10 md:bg-ink md:px-1">+</span>
              )}
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-col gap-5 border border-dashed border-white/60 p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[52ch]">
            <span className="font-semibold">Not sure what your printer takes?</span> <span className="text-mist">Send the model or a photo of your current label.</span>
          </p>
          <div className="flex flex-wrap gap-3">
            {wa && (
              <Button asChild variant="outline-light">
                <a href={wa} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
              </Button>
            )}
            <Button asChild>
              <Link href="/contact?product=barcode-solutions">Get compatibility help</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
