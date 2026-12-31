import type { NextRequest } from "next/server";
import { RTW_PRODUCTS } from "@/app/data/atelier-data";
import { connectToDatabase } from "@/app/lib/mongodb";
import { ProductModel, type IProductDoc } from "@/app/models/ProductModel";

export async function GET(request: NextRequest) {
  const category = request.nextUrl.searchParams.get("category");

  try {
    const db = await connectToDatabase();
    if (db) {
      const count = await ProductModel.countDocuments();
      const hasStaleSeed = await ProductModel.exists({
        $or: [
          { slug: "camo-jacquard-zip-senator" },
          { slug: "rose-taupe-studded-shirt" },
          { slug: "charcoal-pinstripe-clasp-set", priceNgn: { $gt: 60000 } },
        ],
      });

      const hasWineTrouser = await ProductModel.exists({
        slug: "wine-pinstripe-gurkha-trousers",
      });

      if (count === 0 || hasStaleSeed || !hasWineTrouser) {
        await ProductModel.deleteMany({
          slug: {
            $in: [
              "camo-jacquard-zip-senator",
              "rose-taupe-studded-shirt",
              ...RTW_PRODUCTS.map((p) => p.slug),
            ],
          },
        });
        await ProductModel.insertMany(
          RTW_PRODUCTS.map(({ id: _id, ...rest }) => rest)
        );
      }

      const filter =
        category && category !== "All"
          ? { category: category as IProductDoc["category"] }
          : {};
      const docs = await ProductModel.find(filter)
        .sort({ createdAt: -1 })
        .lean();

      const products = docs.map((doc) => ({
        ...doc,
        id: String(doc._id),
      }));
      return Response.json({ products });
    }
  } catch {
    // Fallback to static catalog if MongoDB is unreachable
  }

  const products =
    category && category !== "All"
      ? RTW_PRODUCTS.filter((product) => product.category === category)
      : RTW_PRODUCTS;

  return Response.json({ products });
}
