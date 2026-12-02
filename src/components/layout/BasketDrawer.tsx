"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { clearBasket, removeFromBasket, setBasketNote, setBasketQty, useBasket } from "@/lib/basket";

/** Navbar button + right-hand drawer listing everything added for a quote. */
export function BasketDrawer() {
  const items = useBasket();
  const [open, setOpen] = useState(false);
  const count = items.length;

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button type="button" aria-label={`Quote basket, ${count} item${count === 1 ? "" : "s"}`} className="relative grid size-11 place-items-center rounded-[3px] border border-white/30 text-white transition-colors hover:border-orange hover:text-orange">
          <ShoppingBag className="size-5" strokeWidth={1.5} />
          {count > 0 && <span className="absolute -top-1.5 -right-1.5 grid min-w-5 place-items-center rounded-full bg-orange px-1 text-[0.7rem] font-semibold text-ink">{count}</span>}
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-ink/70" />
        <Dialog.Content aria-describedby="basket-desc" className="glass fixed inset-y-0 right-0 z-[90] flex w-full max-w-md flex-col bg-ink/90 p-6 text-white">
          <div className="flex items-center justify-between">
            <Dialog.Title className="text-2xl font-light tracking-[-0.02em]">Quote basket</Dialog.Title>
            <Dialog.Close asChild>
              <button type="button" aria-label="Close basket" className="grid size-11 place-items-center rounded-[3px] border border-white/30">
                <X className="size-5" />
              </button>
            </Dialog.Close>
          </div>
          <p id="basket-desc" className="mono mt-2 text-mist">No prices — we quote to your spec</p>

          {items.length === 0 ? (
            <div className="mt-9 text-center">
              <ShoppingBag className="mx-auto size-10 text-mist" strokeWidth={1.2} aria-hidden />
              <p className="mt-4 text-lg font-light">Your basket is empty.</p>
              <p className="mt-1 text-sm text-mist">Open any product and choose “Add to quote basket”.</p>
              <Button asChild className="mt-8" onClick={() => setOpen(false)}>
                <Link href="/products">Browse products</Link>
              </Button>
            </div>
          ) : (
            <>
              <ul className="mt-6 flex-1 divide-y divide-edge overflow-y-auto border-y border-edge">
                {items.map((i) => (
                  <li key={i.slug} className="py-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link href={`/products/${i.slug.split("#")[0]}`} onClick={() => setOpen(false)} className="font-medium hover:text-orange">
                          {i.name}
                        </Link>
                        <p className="mono text-[0.65rem] text-mist">{i.sku}</p>
                      </div>
                      <button type="button" onClick={() => removeFromBasket(i.slug)} aria-label={`Remove ${i.name}`} className="grid size-9 place-items-center text-mist hover:text-orange">
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex items-center border border-white/25">
                        <button type="button" aria-label="Decrease quantity" onClick={() => setBasketQty(i.slug, i.qty - 1)} className="grid size-10 place-items-center hover:bg-white/10">
                          <Minus className="size-4" />
                        </button>
                        <input
                          aria-label={`Quantity for ${i.name}`}
                          inputMode="numeric"
                          value={i.qty}
                          onChange={(e) => setBasketQty(i.slug, Number(e.target.value.replace(/\D/g, "")) || 1)}
                          className="h-10 w-16 bg-transparent text-center text-sm outline-none"
                        />
                        <button type="button" aria-label="Increase quantity" onClick={() => setBasketQty(i.slug, i.qty + 1)} className="grid size-10 place-items-center hover:bg-white/10">
                          <Plus className="size-4" />
                        </button>
                      </div>
                      <input
                        aria-label={`Notes for ${i.name}`}
                        placeholder="Size / material / finish"
                        value={i.note}
                        onChange={(e) => setBasketNote(i.slug, e.target.value)}
                        className="h-10 min-w-0 flex-1 border border-white/25 bg-transparent px-3 text-sm outline-none placeholder:text-mist focus:border-orange"
                      />
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-5 grid gap-3">
                <Button asChild size="lg" onClick={() => setOpen(false)}>
                  <Link href="/contact?basket=1">
                    Request quote for {count} item{count === 1 ? "" : "s"} <ArrowRight data-arrow />
                  </Link>
                </Button>
                <button type="button" onClick={clearBasket} className="mono min-h-11 text-mist hover:text-white">
                  Clear basket
                </button>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
