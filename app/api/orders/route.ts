import type { NextRequest } from "next/server";
import { ATELIER_BANK_DETAILS } from "@/app/data/atelier-data";
import { connectToDatabase } from "@/app/lib/mongodb";
import { RtwOrderModel } from "@/app/models/RtwOrderModel";
import type { RtwOrderPayload } from "@/app/types/atelier";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as RtwOrderPayload;

    if (!body.customerName || !body.phone || !body.items?.length) {
      return Response.json(
        { error: "Customer details and at least one item are required." },
        { status: 400 }
      );
    }

    const randomDigits = Math.floor(10000 + Math.random() * 90000);
    const orderNumber = `VJ-RTW-${randomDigits}`;
    const paymentReference = `VJA-${randomDigits}`;

    const db = await connectToDatabase();
    if (db) {
      await RtwOrderModel.create({
        orderNumber,
        paymentReference,
        ...body,
        status: "Awaiting Transfer Confirmation",
      });
    }

    return Response.json(
      {
        orderNumber,
        paymentReference,
        status: "Awaiting Transfer Confirmation",
        totalNgn: body.totalNgn,
        bankDetails: {
          bankName: ATELIER_BANK_DETAILS.bankName,
          accountName: ATELIER_BANK_DETAILS.accountName,
          accountNumber: ATELIER_BANK_DETAILS.accountNumber,
        },
        createdAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch {
    return Response.json(
      { error: "Invalid order checkout payload." },
      { status: 400 }
    );
  }
}
