import Link from "next/link";
import { ArrowRight, Package, Printer, ScrollText, Tags } from "lucide-react";
import { ProductArt } from "@/components/ui/ProductArt";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { CATEGORIES } from "@/data/categories";

const ICONS = { "labels-tags": Tags, "thermal-consumables": ScrollText, "barcode-hardware": Printer, "packaging-printing": Package } as const;

/** 01 — left intro + four white cards with orange outline icons and a product visual. */
export function ServicesCards({ number = "01" }: { number?: string }) {
  return (
    <section id="products" aria-labelledby="services-heading" className="section-y bg-white">
      <div className="wrap grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHead id="services-heading" number={number} eyebrow="What we supply" title={["Every product,", "made for your line"]} lede="Labels, thermal rolls, printers and packaging — each quoted to your size, material and quantity. No price list." />
          <Link href="/products" className="link-draw mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold tracking-wide uppercase">
            View all products <ArrowRight className="size-4 text-orange-text" aria-hidden />
          </Link>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
          {CATEGORIES.map((c, i) => {
            const Icon = ICONS[c.id];
            return (
              <li key={c.id}>
                <Reveal delay={i * 0.06} className="h-full">
                  <Link href={`/products?category=${c.id}`} className="card flex h-full flex-col p-6">
                    <span className="grid size-12 place-items-center rounded-full border border-orange/40 text-orange-text">
                      <Icon className="size-5" strokeWidth={1.5} aria-hidden />
                    </span>
                    <span className="mono mt-5 text-muted">{c.number}</span>
                    <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em]">{c.title}</h3>
                    <p className="mt-2 text-[0.95rem] text-muted">{c.description}</p>
                    <span className="mt-6 block aspect-[16/10] overflow-hidden rounded-[10px] bg-snow">
                      <ProductArt kind={c.art} title={`${c.title} visual`} className="bg-snow" />
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
