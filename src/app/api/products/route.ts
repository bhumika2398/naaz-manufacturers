import { NextResponse, type NextRequest } from "next/server";
import { isCategoryId } from "@/data/categories";
import { filterProducts } from "@/data/products";
import type { ApiResponse, Product } from "@/types";

/** GET /api/products?category=labels-tags&q=barcode */
export async function GET(request: NextRequest) {
  const category = request.nextUrl.searchParams.get("category");
  const q = request.nextUrl.searchParams.get("q");
  if (category && category !== "all" && !isCategoryId(category)) {
    return NextResponse.json<ApiResponse>({ ok: false, message: `Unknown category "${category}"` }, { status: 400 });
  }
  if (q && q.length > 100) {
    return NextResponse.json<ApiResponse>({ ok: false, message: "Query too long" }, { status: 400 });
  }
  const data = filterProducts(category, q);
  return NextResponse.json<ApiResponse<Product[]>>(
    { ok: true, message: `${data.length} products`, data },
    { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } },
  );
}
