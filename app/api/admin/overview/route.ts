import { isAdminAuthenticated } from "@/app/lib/admin-auth";
import { isFirebaseConfigured } from "@/app/lib/firebase";
import { connectToDatabase, isMongoConfigured } from "@/app/lib/mongodb";
import { BespokeOrderModel } from "@/app/models/BespokeOrderModel";
import { ConsultationModel } from "@/app/models/ConsultationModel";
import { LookbookModel } from "@/app/models/LookbookModel";
import { ProductModel } from "@/app/models/ProductModel";
import { RtwOrderModel } from "@/app/models/RtwOrderModel";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const mongoConfigured = isMongoConfigured();
  const firebaseConfigured = isFirebaseConfigured();

  try {
    const db = await connectToDatabase();
    if (!db) {
      return Response.json({
        mongoConnected: false,
        mongoConfigured,
        firebaseConfigured,
        stats: {
          lookbookCount: 0,
          productCount: 0,
          bespokeCount: 0,
          rtwOrderCount: 0,
          consultationCount: 0,
          totalRtwRevenueNgn: 0,
        },
        bespokeOrders: [],
        rtwOrders: [],
        consultations: [],
      });
    }

    const [
      lookbookCount,
      productCount,
      bespokeOrders,
      rtwOrders,
      consultations,
    ] = await Promise.all([
      LookbookModel.countDocuments(),
      ProductModel.countDocuments(),
      BespokeOrderModel.find().sort({ createdAt: -1 }).lean(),
      RtwOrderModel.find().sort({ createdAt: -1 }).lean(),
      ConsultationModel.find().sort({ createdAt: -1 }).lean(),
    ]);

    const totalRtwRevenueNgn = rtwOrders.reduce(
      (sum, o) => sum + (o.totalNgn || 0),
      0
    );

    return Response.json({
      mongoConnected: true,
      mongoConfigured,
      firebaseConfigured,
      stats: {
        lookbookCount,
        productCount,
        bespokeCount: bespokeOrders.length,
        rtwOrderCount: rtwOrders.length,
        consultationCount: consultations.length,
        totalRtwRevenueNgn,
      },
      bespokeOrders: bespokeOrders.map((d) => ({ ...d, id: String(d._id) })),
      rtwOrders: rtwOrders.map((d) => ({ ...d, id: String(d._id) })),
      consultations: consultations.map((d) => ({ ...d, id: String(d._id) })),
    });
  } catch (err) {
    return Response.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to load admin overview.",
      },
      { status: 500 }
    );
  }
}
