import type { NextRequest } from "next/server";
import { isAdminAuthenticated } from "@/app/lib/admin-auth";
import { connectToDatabase } from "@/app/lib/mongodb";
import { LookbookModel } from "@/app/models/LookbookModel";

export async function PATCH(
  request: NextRequest,
  context: RouteContext<"/api/admin/lookbook/[id]">
) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const db = await connectToDatabase();
  if (!db) {
    return Response.json(
      { error: "MONGODB_URI is not configured." },
      { status: 503 }
    );
  }

  const updates = await request.json();
  const updated = await LookbookModel.findByIdAndUpdate(id, updates, {
    new: true,
  }).lean();

  return Response.json({
    item: updated ? { ...updated, id: String(updated._id) } : null,
  });
}

export async function DELETE(
  _req: NextRequest,
  context: RouteContext<"/api/admin/lookbook/[id]">
) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const db = await connectToDatabase();
  if (!db) {
    return Response.json(
      { error: "MONGODB_URI is not configured." },
      { status: 503 }
    );
  }

  await LookbookModel.findByIdAndDelete(id);
  return Response.json({ deleted: true });
}
