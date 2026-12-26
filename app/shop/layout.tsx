import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Ready-to-Wear Shop",
  description:
    "Shop standard-sized Senator sets, bouclé jackets, Egyptian cotton shirts, and Gurkha trousers ready for dispatch from Amassoma.",
  openGraph: {
    title: "Ready-to-Wear Shop | VICK JACOBS Bespoke Atelier",
    description:
      "Luxury menswear capsule ready for immediate dispatch from Amassoma, Bayelsa State.",
    images: [{ url: "/vicks-clothier/web/Nick2.jpg", width: 1200, height: 1800 }],
  },
};

export default function ShopLayout({ children }: { children: ReactNode }) {
  return children;
}
