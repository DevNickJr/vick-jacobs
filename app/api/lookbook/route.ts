import type { NextRequest } from "next/server";
import { LOOKBOOK_ITEMS } from "@/app/data/atelier-data";
import { connectToDatabase } from "@/app/lib/mongodb";
import { LookbookModel, type ILookbookDoc } from "@/app/models/LookbookModel";

export async function GET(request: NextRequest) {
  const category = request.nextUrl.searchParams.get("category");

  try {
    const db = await connectToDatabase();
    if (db) {
      const count = await LookbookModel.countDocuments();
      const hasStaleSeed = await LookbookModel.exists({
        $or: [
          { title: "Camo-Jacquard Zip Senator" },
          { title: "Vick Jacobs Bouclé Tweed Jacket", category: "Casual Luxury" },
          { origin: { $regex: /Yenagoa/i } },
        ],
      });

      const hasWineTrouser = await LookbookModel.exists({
        title: "Wine Pinstripe Gurkha Trousers",
      });

      if (count === 0 || hasStaleSeed || !hasWineTrouser) {
        await LookbookModel.deleteMany({
          title: {
            $in: [
              "Camo-Jacquard Zip Senator",
              ...LOOKBOOK_ITEMS.map((item) => item.title),
            ],
          },
        });
        await LookbookModel.insertMany(
          LOOKBOOK_ITEMS.map(({ id: _id, ...rest }) => rest)
        );
      }

      const filter =
        category && category !== "All"
          ? { category: category as ILookbookDoc["category"] }
          : {};
      const docs = await LookbookModel.find(filter)
        .sort({ createdAt: -1 })
        .lean();

      const items = docs.map((doc) => ({
        ...doc,
        id: String(doc._id),
      }));
      return Response.json({ items });
    }
  } catch {
    // Fallback to static catalog if MongoDB is unreachable
  }

  const items =
    category && category !== "All"
      ? LOOKBOOK_ITEMS.filter((item) => item.category === category)
      : LOOKBOOK_ITEMS;

  return Response.json({ items });
}
