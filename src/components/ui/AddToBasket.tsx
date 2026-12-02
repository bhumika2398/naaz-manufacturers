"use client";

import { Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { addToBasket } from "@/lib/basket";
import type { Product } from "@/types";

/** Quantity + note + "Add to quote basket" with a confirmation state. */
export function AddToBasket({ product }: { product: Pick<Product, "slug" | "name" | "sku"> }) {
  const [qty, setQty] = useState(100);
  const [note, setNote] = useState("");
  const [added, setAdded] = useState(false);

  const add = () => {
    addToBasket({ slug: product.slug, name: product.name, sku: product.sku, qty, note: note.trim() });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };

  return (
    <div className="mt-8 border border-line bg-snow p-5">
      <p className="mono text-muted">Add to quote basket</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-[auto_1fr]">
        <div>
          <label htmlFor={`qty-${product.slug}`} className="mono mb-2 block text-[0.65rem] text-muted">Quantity</label>
          <div className="flex items-center border border-ink/30 bg-white">
            <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - (q > 100 ? 50 : 10)))} className="grid size-11 place-items-center hover:bg-snow">
              <Minus className="size-4" />
            </button>
            <input
              id={`qty-${product.slug}`}
              inputMode="numeric"
              value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value.replace(/\D/g, "")) || 1))}
              className="h-11 w-20 bg-transparent text-center outline-none"
            />
            <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => q + (q >= 100 ? 50 : 10))} className="grid size-11 place-items-center hover:bg-snow">
              <Plus className="size-4" />
            </button>
          </div>
        </div>
        <div>
          <label htmlFor={`note-${product.slug}`} className="mono mb-2 block text-[0.65rem] text-muted">Size / material / finish (optional)</label>
          <input
            id={`note-${product.slug}`}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. 50 × 25 mm, 1 inch core"
            className="h-11 w-full border border-ink/30 bg-white px-3 outline-none placeholder:text-muted focus:border-orange"
          />
        </div>
      </div>
      <Button type="button" size="lg" onClick={add} className="mt-5 w-full" variant={added ? "ink" : "primary"} aria-live="polite">
        {added ? (
          <>
            <Check /> Added to basket
          </>
        ) : (
          <>
            <ShoppingBag /> Add to quote basket
          </>
        )}
      </Button>
      <p className="mt-3 text-xs text-muted">No payment needed. You&apos;ll review the basket and send one quote request.</p>
    </div>
  );
}
