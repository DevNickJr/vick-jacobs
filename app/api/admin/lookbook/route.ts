import type { NextRequest } from "next/server";
import { isAdminAuthenticated } from "@/app/lib/admin-auth";
import { connectToDatabase } from "@/app/lib/mongodb";
import { LookbookModel } from "@/app/models/LookbookModel";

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
    const created = await LookbookModel.create(body);
    return Response.json(
      { item: { ...created.toObject(), id: String(created._id) } },
      { status: 201 }
    );
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : "Create failed." },
      { status: 400 }
    );
  }
}
