import type { Category } from "@/types";

export const CATEGORIES: Category[] = [
  { id: "labels-tags", number: "01", title: "Labels & Tags", description: "Barcode labels by the roll, custom stickers, paper tags and luggage tags.", art: "label-roll" },
  { id: "thermal-consumables", number: "02", title: "Thermal & Consumables", description: "Thermal paper rolls, TTR ribbon rolls and printer ribbons.", art: "thermal-roll" },
  { id: "barcode-hardware", number: "03", title: "Barcode Hardware", description: "Barcode printers and matched label + ribbon + printer set-ups.", art: "printer" },
  { id: "packaging-printing", number: "04", title: "Packaging & Printing", description: "Custom boxes, offset printing on board, foiling and punching.", art: "box" },
];

export const getCategory = (id: string) => CATEGORIES.find((c) => c.id === id);
export const isCategoryId = (id: string): id is Category["id"] => CATEGORIES.some((c) => c.id === id);
