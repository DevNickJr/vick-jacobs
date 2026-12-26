import mongoose, { Schema, type Model } from "mongoose";

export interface ILookbookDoc {
  title: string;
  subtitle: string;
  category:
    | "Traditional / Native"
    | "Formal Suits"
    | "Casual Luxury"
    | "Streetwear";
  fabric: string;
  origin: string;
  craftNotes: string;
  image: string;
  gallery?: string[];
  videoUrl?: string;
  aspect: "portrait" | "tall" | "square";
  featured?: boolean;
  createdAt?: Date;
}

const LookbookSchema = new Schema<ILookbookDoc>(
  {
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    category: {
      type: String,
      enum: [
        "Traditional / Native",
        "Formal Suits",
        "Casual Luxury",
        "Streetwear",
      ],
      required: true,
    },
    fabric: { type: String, required: true },
    origin: { type: String, default: "Handcrafted in Amassoma" },
    craftNotes: { type: String, required: true },
    image: { type: String, required: true },
    gallery: { type: [String], default: [] },
    videoUrl: { type: String },
    aspect: {
      type: String,
      enum: ["portrait", "tall", "square"],
      default: "portrait",
    },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const LookbookModel: Model<ILookbookDoc> =
  mongoose.models.LookbookItem ||
  mongoose.model<ILookbookDoc>("LookbookItem", LookbookSchema);
