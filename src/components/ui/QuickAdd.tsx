"use client";

import { Check, Plus } from "lucide-react";
import { useState } from "react";
import { addToBasket } from "@/lib/basket";

/** Small "+ Quote" button for product cards (sits above the card's full-card link). */
export function QuickAdd({ slug, name, sku }: { slug: string; name: string; sku: string }) {
  const [added, setAdded] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        addToBasket({ slug, name, sku, qty: 100 });
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1800);
      }}
      aria-label={`Add ${name} to quote basket`}
      className="relative z-10 inline-flex min-h-11 items-center gap-1.5 rounded-[3px] border border-ink/25 px-3 text-xs font-semibold tracking-wide uppercase transition-colors hover:border-orange hover:bg-orange"
    >
      {added ? <Check className="size-3.5" /> : <Plus className="size-3.5" />}
      {added ? "Added" : "Quote"}
    </button>
  );
}
