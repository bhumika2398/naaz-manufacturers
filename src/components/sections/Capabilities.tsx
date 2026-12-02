import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductArt } from "@/components/ui/ProductArt";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import type { ArtKind } from "@/types";

const COLS: { number: string; dot: string; title: string; body: string; tag: string; href: string; art: ArtKind }[] = [
  { number: "01", dot: "bg-orange", title: "Labels & Tags", body: "Barcode labels by the roll, stickers, paper and luggage tags. Matched to your printer.", tag: "Barcode · Stickers", href: "/products?category=labels-tags", art: "label-roll" },
  { number: "02", dot: "bg-muted", title: "Thermal & Consumables", body: "Thermal paper rolls, TTR ribbons and printer ribbons for steady, clean printing.", tag: "Thermal · TTR", href: "/products?category=thermal-consumables", art: "thermal-roll" },
  { number: "03", dot: "bg-ink", title: "Packaging & Printing", body: "Custom boxes with offset printing, foiling and punching, made to your size.", tag: "Boxes · Foil · Punch", href: "/products?category=packaging-printing", art: "box" },
];

/** 02 — light section: three numbered cards, an image each, a mono pill and an arrow. */
export function Capabilities({ number = "02" }: { number?: string }) {
  return (
    <section aria-labelledby="cap-heading" className="section-y bg-snow">
      <div className="wrap">
        <SectionHead id="cap-heading" number={number} eyebrow="Our capabilities" title={["One partner. Complete range."]} lede="From a few rolls to regular supply — everything you label and pack, from one supplier." />
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {COLS.map((c, i) => (
            <li key={c.number}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="card card-lift flex h-full flex-col p-5">
                  <p className="mono flex items-center gap-3 text-muted">
                    <span aria-hidden className={`size-2 rounded-full ${c.dot}`} />
                    {c.number}
                    <span aria-hidden className="h-px flex-1 bg-line" />
                  </p>
                  <div className="mt-5 aspect-[16/10] overflow-hidden rounded-[10px] bg-snow">
                    <ProductArt kind={c.art} title={`${c.title} visual`} className="bg-snow" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em]">{c.title}</h3>
                  <p className="mt-2 max-w-[36ch] text-[0.95rem] text-muted">{c.body}</p>
                  <div className="mt-auto flex items-center justify-between pt-5">
                    <span className="mono rounded-full border border-line px-3.5 py-2 text-[0.65rem]">{c.tag}</span>
                    <Link href={c.href} aria-label={`View ${c.title}`} className="grid size-11 place-items-center transition-colors hover:text-orange-text">
                      <ArrowRight className="size-5" strokeWidth={1.5} />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
