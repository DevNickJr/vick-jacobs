import mongoose, { Schema, type Model } from "mongoose";

export interface IRtwOrderDoc {
  orderNumber: string;
  paymentReference: string;
  customerName: string;
  email: string;
  phone: string;
  deliveryAddress: string;
  state: string;
  items: {
    productId: string;
    name: string;
    size: string;
    quantity: number;
    unitPriceNgn: number;
  }[];
  totalNgn: number;
  paymentMethod: "Bank Transfer";
  status:
    | "Awaiting Transfer Confirmation"
    | "Payment Confirmed"
    | "Dispatched";
  createdAt?: Date;
}

const RtwOrderSchema = new Schema<IRtwOrderDoc>(
  {
    orderNumber: { type: String, required: true, unique: true },
    paymentReference: { type: String, required: true },
    customerName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    deliveryAddress: { type: String, required: true },
    state: { type: String, required: true },
    items: [
      {
        productId: String,
        name: String,
        size: String,
        quantity: Number,
        unitPriceNgn: Number,
      },
    ],
    totalNgn: { type: Number, required: true },
    paymentMethod: { type: String, default: "Bank Transfer" },
    status: {
      type: String,
      enum: [
        "Awaiting Transfer Confirmation",
        "Payment Confirmed",
        "Dispatched",
      ],
      default: "Awaiting Transfer Confirmation",
    },
  },
  { timestamps: true }
);

export const RtwOrderModel: Model<IRtwOrderDoc> =
  mongoose.models.RtwOrder ||
  mongoose.model<IRtwOrderDoc>("RtwOrder", RtwOrderSchema);
