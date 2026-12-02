import type { Metadata } from "next";
import { ProductCatalog } from "@/components/sections/ProductCatalog";
import { QuoteCta } from "@/components/sections/QuoteCta";
import { PageHeader } from "@/components/ui/PageHeader";
import { PRODUCTS } from "@/data/products";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Products — barcode labels, thermal rolls, TTR ribbons, printers & boxes",
  description: `Barcode labels, stickers, tags, thermal paper rolls, TTR ribbons, barcode printers and custom boxes from ${SITE.name}, ${SITE.city}.`,
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader eyebrow="Products" art="label-roll" sku={`CAT · ${PRODUCTS.length} items`} title={["Everything for", "labelling and packing."]} lede="No price list — every quote is matched to your size, material and quantity." />
      <ProductCatalog />
      <QuoteCta />
    </>
  );
}
