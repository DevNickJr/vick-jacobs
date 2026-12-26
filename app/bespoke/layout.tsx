import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Bespoke Commission & Measurements",
  description:
    "Commission a custom-tailored Senator outfit or suit from Amassoma. Submit your measurements and inspiration photos online.",
  openGraph: {
    title: "Bespoke Commission | VICK JACOBS Bespoke Atelier",
    description:
      "Select your silhouette, input your measurements with our guided chart, and attach inspiration photos.",
    images: [{ url: "/vicks-clothier/web/Nick6.jpg", width: 1200, height: 1800 }],
  },
};

export default function BespokeLayout({ children }: { children: ReactNode }) {
  return children;
}
