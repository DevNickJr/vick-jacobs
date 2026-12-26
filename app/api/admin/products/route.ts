import type { NextRequest } from "next/server";
import { isAdminAuthenticated } from "@/app/lib/admin-auth";
import { connectToDatabase } from "@/app/lib/mongodb";
import { ProductModel } from "@/app/models/ProductModel";

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const db = await connectToDatabase();
    if (!db) {
      return Response.json(
        { error: "MONGODB_URI is not configured in .env.local." },
        { status: 503 }
      );
    }

    const body = await request.json();
    const slug =
      body.slug ||
      `${String(body.name || "piece")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`;

    const created = await ProductModel.create({ ...body, slug });
    return Response.json(
      { product: { ...created.toObject(), id: String(created._id) } },
      { status: 201 }
    );
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : "Create failed." },
      { status: 400 }
    );
  }
}
