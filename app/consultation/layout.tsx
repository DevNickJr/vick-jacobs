import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Book a Fitting Consultation",
  description:
    "Schedule an in-person fitting at our Amassoma, Bayelsa showroom or book a virtual video consultation via calendar or WhatsApp.",
  openGraph: {
    title: "Book a Fitting | VICK JACOBS Bespoke Atelier",
    description:
      "Private in-person fittings in Amassoma, Bayelsa State or guided virtual video consultations.",
    images: [{ url: "/vicks-clothier/web/Nick7.jpg", width: 1200, height: 1800 }],
  },
};

export default function ConsultationLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
