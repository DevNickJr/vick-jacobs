import type { NextRequest } from "next/server";
import { connectToDatabase } from "@/app/lib/mongodb";
import { BespokeOrderModel } from "@/app/models/BespokeOrderModel";
import type { BespokeOrderPayload } from "@/app/types/atelier";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as BespokeOrderPayload;

    if (!body.fullName || !body.phone || !body.styleType) {
      return Response.json(
        { error: "Full name, phone number, and style selection are required." },
        { status: 400 }
      );
    }

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const orderCode = `VJ-BSP-${randomDigits}`;
    const status = "Received — Pending Atelier Review" as const;

    const db = await connectToDatabase();
    if (db) {
      await BespokeOrderModel.create({
        orderCode,
        ...body,
        measurements: { ...body.measurements },
        status,
      });
    }

    return Response.json(
      {
        orderCode,
        status,
        estimatedTimeline: "14 – 21 working days (includes first basted fitting)",
        createdAt: new Date().toISOString(),
        summary: body,
      },
      { status: 201 }
    );
  } catch {
    return Response.json(
      { error: "Invalid bespoke order submission." },
      { status: 400 }
    );
  }
}
