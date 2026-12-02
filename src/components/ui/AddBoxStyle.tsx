"use client";

import { Check, Plus } from "lucide-react";
import { useState } from "react";
import { addToBasket } from "@/lib/basket";

/** "Add to quote basket" for a box style on the packaging page. */
export function AddBoxStyle({ id, label }: { id: string; label: string }) {
  const [added, setAdded] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        addToBasket({ slug: `custom-boxes#${id}`, name: `Custom box — ${label}`, sku: "BX-5010", qty: 500, note: `Style: ${label}` });
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1800);
      }}
      className="inline-flex min-h-11 items-center gap-2 rounded-[3px] border border-ink/30 px-4 text-xs font-semibold tracking-wide uppercase transition-colors hover:border-orange hover:bg-orange"
    >
      {added ? <Check className="size-4" /> : <Plus className="size-4" />}
      {added ? "Added to basket" : "Add to quote basket"}
    </button>
  );
}
