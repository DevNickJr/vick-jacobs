import mongoose, { Schema, type Model } from "mongoose";

export interface IProductDoc {
  slug: string;
  name: string;
  category:
    | "Traditional / Native"
    | "Formal Suits"
    | "Casual Luxury"
    | "Streetwear"
    | "Shirts & Trousers";
  priceNgn: number;
  fabric: string;
  description: string;
  image: string;
  sizes: ("S" | "M" | "L" | "XL" | "XXL")[];
  inStock: boolean;
  leadTime: string;
  createdAt?: Date;
}

const ProductSchema = new Schema<IProductDoc>(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    category: {
      type: String,
      enum: [
        "Traditional / Native",
        "Formal Suits",
        "Casual Luxury",
        "Streetwear",
        "Shirts & Trousers",
      ],
      required: true,
    },
    priceNgn: { type: Number, required: true },
    fabric: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    sizes: {
      type: [String],
      default: ["S", "M", "L", "XL", "XXL"],
    },
    inStock: { type: Boolean, default: true },
    leadTime: {
      type: String,
      default: "Dispatches in 48 hours from Amassoma",
    },
  },
  { timestamps: true }
);

export const ProductModel: Model<IProductDoc> =
  mongoose.models.Product ||
  mongoose.model<IProductDoc>("Product", ProductSchema);
