import type { NextRequest } from "next/server";
import { isAdminAuthenticated } from "@/app/lib/admin-auth";
import { connectToDatabase } from "@/app/lib/mongodb";
import { BespokeOrderModel } from "@/app/models/BespokeOrderModel";
import { RtwOrderModel } from "@/app/models/RtwOrderModel";

export async function PATCH(
  request: NextRequest,
  context: RouteContext<"/api/admin/orders/[id]">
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

  const { type, status } = (await request.json()) as {
    type: "rtw" | "bespoke";
    status: string;
  };

  if (type === "bespoke") {
    const updated = await BespokeOrderModel.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).lean();
    return Response.json({ order: updated });
  }

  const updated = await RtwOrderModel.findByIdAndUpdate(
    id,
    { status },
    { new: true }
  ).lean();
  return Response.json({ order: updated });
}
