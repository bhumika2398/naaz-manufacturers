"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { ProductArt } from "@/components/ui/ProductArt";
import { SectionHead } from "@/components/ui/SectionHead";
import { PRODUCTS } from "@/data/products";
import { cn } from "@/lib/utils";
import type { CategoryId } from "@/types";

const FILTERS: { id: "all" | CategoryId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "labels-tags", label: "Labels" },
  { id: "thermal-consumables", label: "Thermal" },
  { id: "barcode-hardware", label: "Printers" },
  { id: "packaging-printing", label: "Packaging" },
];

/** 06 — sample products: filter pills + a clean tile grid. Static tiles, no motion. */
export function Gallery({ number = "06" }: { number?: string }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const items = PRODUCTS.filter((p) => filter === "all" || p.category === filter).slice(0, filter === "all" ? 10 : 12);

  return (
    <section aria-labelledby="gallery-heading" className="section-y bg-snow">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHead id="gallery-heading" number={number} eyebrow="From our range" title={["Some examples"]} lede="Representative products. Most work is made to your size and spec." className="lg:max-w-xl" />
          <div role="group" aria-label="Filter products" className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={cn("min-h-11 rounded-full border px-5 text-sm font-medium transition-colors", filter === f.id ? "border-orange bg-white text-orange-text" : "border-transparent text-muted hover:text-ink")}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {items.map((p) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}`} className="group block">
                <span className="block aspect-[4/3] overflow-hidden rounded-[10px] bg-surface">
                  <ProductArt tone="dark" kind={p.art} title={p.name} className="bg-surface transition-opacity duration-300 group-hover:opacity-85" />
                </span>
                <span className="mono mt-3 block text-muted">{p.sku}</span>
                <span className="block text-[0.95rem] font-semibold">{p.name}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8 text-center">
          <Link href="/products" className="inline-flex min-h-12 items-center gap-2 rounded-[3px] border border-line px-6 text-[0.8125rem] font-semibold tracking-[0.05em] uppercase transition-colors hover:border-ink">
            View all products <ArrowRight className="size-4 text-orange-text" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
