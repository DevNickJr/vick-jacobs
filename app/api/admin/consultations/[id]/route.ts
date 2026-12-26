import type { NextRequest } from "next/server";
import { isAdminAuthenticated } from "@/app/lib/admin-auth";
import { connectToDatabase } from "@/app/lib/mongodb";
import { ConsultationModel } from "@/app/models/ConsultationModel";

export async function PATCH(
  request: NextRequest,
  context: RouteContext<"/api/admin/consultations/[id]">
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

  const { status } = (await request.json()) as { status: string };
  const updated = await ConsultationModel.findByIdAndUpdate(
    id,
    { status },
    { new: true }
  ).lean();

  return Response.json({ consultation: updated });
}
