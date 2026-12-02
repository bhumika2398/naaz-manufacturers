import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getCategory } from "@/data/categories";
import type { Product } from "@/types";
import { ProductMedia } from "./ProductMedia";
import { QuickAdd } from "./QuickAdd";

/** Brutal card: 2px border, hard shadow that shifts on hover. No price — always quote. */
export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card group relative flex h-full flex-col bg-white">
      <div className="relative border-b border-ink">
        <ProductMedia photo={product.photo} art={product.art} alt={product.name} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" className="aspect-[3/2]" />
        <span className="mono absolute top-0 left-0 bg-ink px-2 py-1 text-white">{product.sku}</span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="mono text-muted">{getCategory(product.category)?.title}</p>
        <h3 className="font-sans text-2xl leading-tight font-semibold">
          <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {product.name}
          </Link>
        </h3>
        <p className="text-[0.95rem] text-muted">{product.summary}</p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
          <span className="flex items-center gap-1.5 text-sm font-semibold">
            View details <ArrowUpRight aria-hidden className="size-4 text-orange-text transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
          <QuickAdd slug={product.slug} name={product.name} sku={product.sku} />
        </div>
      </div>
    </article>
  );
}
