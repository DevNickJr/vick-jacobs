import mongoose, { Schema, type Model } from "mongoose";

export interface IConsultationDoc {
  bookingRef: string;
  fullName: string;
  email: string;
  phone: string;
  mode: "In-Person (Amassoma Atelier)" | "Virtual Video Fitting";
  serviceInterest: string;
  date: string;
  timeSlot: string;
  notes?: string;
  status: "Confirmed" | "Completed" | "Cancelled";
  createdAt?: Date;
}

const ConsultationSchema = new Schema<IConsultationDoc>(
  {
    bookingRef: { type: String, required: true, unique: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    mode: {
      type: String,
      enum: ["In-Person (Amassoma Atelier)", "Virtual Video Fitting"],
      required: true,
    },
    serviceInterest: { type: String, required: true },
    date: { type: String, required: true },
    timeSlot: { type: String, required: true },
    notes: { type: String },
    status: {
      type: String,
      enum: ["Confirmed", "Completed", "Cancelled"],
      default: "Confirmed",
    },
  },
  { timestamps: true }
);

export const ConsultationModel: Model<IConsultationDoc> =
  mongoose.models.Consultation ||
  mongoose.model<IConsultationDoc>("Consultation", ConsultationSchema);
