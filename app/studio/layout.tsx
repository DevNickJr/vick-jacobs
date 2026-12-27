import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Studio & Behind the Scenes",
  description:
    "Go inside the Vick Jacobs Amassoma atelier: garment showcases, late-night stitching, fitting sessions, and off-duty moments with the founder.",
  openGraph: {
    title: "Atelier Studio & Reels | VICK JACOBS",
    description:
      "Garment showcases and behind-the-scenes moments from our Amassoma, Bayelsa studio.",
    images: [
      {
        url: "/new-stuff/temp_image_85DDEEE4-9023-4F64-8673-C817F6F007D9.WEBP",
        width: 1200,
        height: 900,
      },
    ],
  },
};

export default function StudioLayout({ children }: { children: ReactNode }) {
  return children;
}
