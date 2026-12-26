import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Editorial Lookbook",
  description:
    "Explore signature Senator two-pieces, full-canvas suiting, and casual luxury crafted by Vick Jacobs in Amassoma.",
  openGraph: {
    title: "The Lookbook | VICK JACOBS Bespoke Atelier",
    description:
      "High-resolution gallery of custom Senator wear, bespoke suits, and resort menswear.",
    images: [{ url: "/vicks-clothier/web/Nick5.jpg", width: 1200, height: 1800 }],
  },
};

export default function LookbookLayout({ children }: { children: ReactNode }) {
  return children;
}
