import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { siteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/products", "/services", "/about", "/contact"].map((p) => ({ url: `${siteUrl}${p}`, priority: p ? 0.8 : 1 })),
    ...PRODUCTS.map((p) => ({ url: `${siteUrl}/products/${p.slug}`, priority: 0.7 })),
  ];
}
