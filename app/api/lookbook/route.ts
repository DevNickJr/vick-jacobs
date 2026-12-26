import type { NextRequest } from "next/server";
import { LOOKBOOK_ITEMS } from "@/app/data/atelier-data";

export async function GET(request: NextRequest) {
  const category = request.nextUrl.searchParams.get("category");

  const items =
    category && category !== "All"
      ? LOOKBOOK_ITEMS.filter((item) => item.category === category)
      : LOOKBOOK_ITEMS;

  return Response.json({ items });
}
