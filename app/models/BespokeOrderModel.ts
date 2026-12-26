import mongoose, { Schema, type Model } from "mongoose";

export interface IBespokeOrderDoc {
  orderCode: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  styleType: string;
  fabricPreference: string;
  occasionDate?: string;
  unit: "in" | "cm";
  measurements: Record<string, string>;
  notes?: string;
  inspirationImages: { name: string; dataUrl: string }[];
  status:
    | "Received — Pending Atelier Review"
    | "Pattern Drafted"
    | "Basted Fitting"
    | "Completed";
  createdAt?: Date;
}

const BespokeOrderSchema = new Schema<IBespokeOrderDoc>(
  {
    orderCode: { type: String, required: true, unique: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    city: { type: String, required: true },
    styleType: { type: String, required: true },
    fabricPreference: { type: String, required: true },
    occasionDate: { type: String },
    unit: { type: String, enum: ["in", "cm"], default: "in" },
    measurements: { type: Schema.Types.Mixed, default: {} },
    notes: { type: String },
    inspirationImages: {
      type: [{ name: String, dataUrl: String }],
      default: [],
    },
    status: {
      type: String,
      enum: [
        "Received — Pending Atelier Review",
        "Pattern Drafted",
        "Basted Fitting",
        "Completed",
      ],
      default: "Received — Pending Atelier Review",
    },
  },
  { timestamps: true }
);

export const BespokeOrderModel: Model<IBespokeOrderDoc> =
  mongoose.models.BespokeOrder ||
  mongoose.model<IBespokeOrderDoc>("BespokeOrder", BespokeOrderSchema);
