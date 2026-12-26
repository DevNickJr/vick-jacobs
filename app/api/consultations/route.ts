import type { NextRequest } from "next/server";
import { connectToDatabase } from "@/app/lib/mongodb";
import { ConsultationModel } from "@/app/models/ConsultationModel";
import type { ConsultationPayload } from "@/app/types/atelier";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ConsultationPayload;

    if (!body.fullName || !body.phone || !body.date || !body.timeSlot) {
      return Response.json(
        {
          error:
            "Please provide your name, phone, date, and preferred time slot.",
        },
        { status: 400 }
      );
    }

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const bookingRef = `VJ-CON-${randomDigits}`;

    const db = await connectToDatabase();
    if (db) {
      await ConsultationModel.create({
        bookingRef,
        ...body,
        status: "Confirmed",
      });
    }

    return Response.json(
      {
        bookingRef,
        status: "Confirmed",
        createdAt: new Date().toISOString(),
        details: body,
      },
      { status: 201 }
    );
  } catch {
    return Response.json(
      { error: "Invalid consultation booking request." },
      { status: 400 }
    );
  }
}
