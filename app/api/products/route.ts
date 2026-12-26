import type { NextRequest } from "next/server";
import { RTW_PRODUCTS } from "@/app/data/atelier-data";

export async function GET(request: NextRequest) {
  const category = request.nextUrl.searchParams.get("category");

  const products =
    category && category !== "All"
      ? RTW_PRODUCTS.filter((product) => product.category === category)
      : RTW_PRODUCTS;

  return Response.json({ products });
}
