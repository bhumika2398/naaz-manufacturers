export type CategoryId =
  | "labels-tags"
  | "thermal-consumables"
  | "barcode-hardware"
  | "packaging-printing";

/** Which illustration / 3D model represents an item. */
export type ArtKind =
  | "label-roll"
  | "stickers"
  | "tag"
  | "thermal-roll"
  | "ribbon"
  | "printer"
  | "box"
  | "sheet"
  | "foil"
  | "die";

export type ModelId = "label-roll" | "thermal-roll" | "printer" | "box";

export interface Category {
  id: CategoryId;
  number: string;
  title: string;
  description: string;
  art: ArtKind;
}

/** A spec row. `example` = typical value, not yet confirmed by the client. */
export interface SpecRow {
  label: string;
  value: string;
  example?: boolean;
}

export interface Product {
  slug: string;
  sku: string;
  name: string;
  category: CategoryId;
  summary: string;
  description: string;
  art: ArtKind;
  /** Optional real photo in /public/images/products — illustration is shown until it is set. */
  photo?: string;
  model?: ModelId;
  specs: SpecRow[];
  suitableFor: string[];
}

export interface Finish {
  id: "matte" | "gloss" | "foil" | "kraft";
  name: string;
  note: string;
  roughness: number;
  metalness: number;
  color: string;
}

export type ApiResponse<T = undefined> =
  | { ok: true; message: string; data?: T }
  | { ok: false; message: string; errors?: Record<string, string[]> };
