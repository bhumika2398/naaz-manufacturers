"use client";

import { Search, X } from "lucide-react";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { ProductCard } from "@/components/ui/ProductCard";
import { CATEGORIES, isCategoryId } from "@/data/categories";
import { filterProducts, PRODUCTS } from "@/data/products";
import { cn } from "@/lib/utils";

export function ProductCatalog() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const q = useDeferredValue(query);

  // Honour ?category= links (read client-side so the page stays static).
  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("category");
    if (!c || !isCategoryId(c)) return;
    const id = window.setTimeout(() => setCategory(c), 0);
    return () => window.clearTimeout(id);
  }, []);

  const results = useMemo(() => filterProducts(category, q), [category, q]);
  const tabs = [{ id: "all", title: "All" }, ...CATEGORIES];

  return (
    <section className="section-y pt-10!">
      <div className="wrap">
        <div className="flex flex-col gap-5 border-b border-line pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {tabs.map((t) => {
              const n = t.id === "all" ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === t.id).length;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={category === t.id}
                  onClick={() => setCategory(t.id)}
                  className={cn("min-h-11 rounded-[6px] border px-4 font-sans text-[0.95rem] font-semibold transition-colors", category === t.id ? "border-ink bg-ink text-white" : "border-ink bg-white hover:bg-orange")}
                >
                  {t.title} <span className="mono ml-1 opacity-70">{n}</span>
                </button>
              );
            })}
          </div>
          <div className="relative w-full lg:max-w-xs">
            <label htmlFor="catalog-search" className="sr-only">Search products</label>
            <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search labels, ribbons, boxes…"
              className="min-h-11 w-full rounded-[6px] border border-ink bg-white pr-9 pl-9 text-[0.95rem] outline-none focus:border-ink"
            />
            {query && (
              <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="absolute top-1/2 right-1 grid size-8 -translate-y-1/2 place-items-center text-muted">
                <X className="size-4" />
              </button>
            )}
          </div>
        </div>
        <p aria-live="polite" className="mono mt-5 text-muted">{results.length} products</p>
        {results.length ? (
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => (
              <li key={p.slug}><ProductCard product={p} /></li>
            ))}
          </ul>
        ) : (
          <p className="mt-10 max-w-[52ch] text-muted">Nothing matches that search. We may still be able to supply it — send us your requirement.</p>
        )}
      </div>
    </section>
  );
}
