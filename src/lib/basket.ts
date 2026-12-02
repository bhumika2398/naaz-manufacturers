"use client";

import { useSyncExternalStore } from "react";

/**
 * Quote basket ("add to cart" for a quote-only business — there are no prices).
 * Persisted in localStorage; shared across tabs via the `storage` event.
 */
export interface BasketItem {
  slug: string;
  name: string;
  sku: string;
  qty: number;
  /** Size / material / finish notes the customer typed. */
  note: string;
}

const KEY = "naaz-quote-basket";
const EMPTY: BasketItem[] = [];
let items: BasketItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) items = parsed.filter((i): i is BasketItem => typeof i?.slug === "string" && typeof i?.qty === "number");
  } catch {
    items = EMPTY;
  }
}

function commit(next: BasketItem[]) {
  items = next.length ? next : EMPTY;
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {}
  listeners.forEach((l) => l());
}

export function addToBasket(item: Omit<BasketItem, "qty" | "note"> & { qty?: number; note?: string }) {
  load();
  const qty = Math.max(1, Math.min(999999, Math.round(item.qty ?? 1)));
  const existing = items.find((i) => i.slug === item.slug);
  if (existing) {
    commit(items.map((i) => (i.slug === item.slug ? { ...i, qty: i.qty + qty, note: item.note ?? i.note } : i)));
  } else {
    commit([...items, { slug: item.slug, name: item.name, sku: item.sku, qty, note: item.note ?? "" }]);
  }
}
export function setBasketQty(slug: string, qty: number) {
  load();
  commit(items.map((i) => (i.slug === slug ? { ...i, qty: Math.max(1, Math.min(999999, Math.round(qty) || 1)) } : i)));
}
export function setBasketNote(slug: string, note: string) {
  load();
  commit(items.map((i) => (i.slug === slug ? { ...i, note } : i)));
}
export function removeFromBasket(slug: string) {
  load();
  commit(items.filter((i) => i.slug !== slug));
}
export function clearBasket() {
  load();
  commit([]);
}

function subscribe(cb: () => void) {
  load();
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      loaded = false;
      load();
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useBasket(): BasketItem[] {
  return useSyncExternalStore(
    subscribe,
    () => {
      load();
      return items;
    },
    () => EMPTY,
  );
}

/** Plain-text summary used to prefill the quote form and the email. */
export function basketSummary(list: BasketItem[]): string {
  return list.map((i) => `• ${i.name} (${i.sku}) — qty ${i.qty}${i.note ? ` — ${i.note}` : ""}`).join("\n");
}
