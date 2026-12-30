import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/app/providers/query-provider";
import { CartProvider } from "@/app/providers/cart-provider";
import { Navbar } from "@/app/components/layout/navbar";
import { Footer } from "@/app/components/layout/footer";
import { CartDrawer } from "@/app/components/layout/cart-drawer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://vickjacobs.com"
  ),
  title: {
    default: "VICK JACOBS | Bespoke Menswear Atelier — Amassoma, Bayelsa",
    template: "%s | VICK JACOBS Bespoke Atelier",
  },
  icons: {
    icon: "/logo-no-bg.png",
    apple: "/logo-no-bg.png",
  },
  description:
    "Custom-tailored Nigerian Senator wear, executive full-canvas suits, and luxury ready-to-wear menswear handcrafted in Amassoma, Bayelsa State.",
  keywords: [
    "Vick Jacobs",
    "Bespoke Menswear Amassoma",
    "Bayelsa Fashion Designer",
    "Nigerian Senator Wear",
    "Custom Suits Nigeria",
    "Luxury Menswear Atelier",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "VICK JACOBS Bespoke Atelier",
    title: "VICK JACOBS | Bespoke Menswear Atelier — Amassoma, Bayelsa",
    description:
      "Hand-cut Nigerian Senator ensembles, full-canvas suiting, and refined casual luxury tailored in Amassoma, Bayelsa State.",
    images: [
      {
        url: "/vicks-clothier/web/Nick12.jpg",
        width: 1200,
        height: 1800,
        alt: "Vick Jacobs Bespoke Menswear Editorial Cover",
      },
      {
        url: "/vicks-clothier/web/Nick5.jpg",
        width: 1200,
        height: 1800,
        alt: "Vick Jacobs Charcoal Pinstripe Two-Piece",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VICK JACOBS | Bespoke Menswear Atelier — Amassoma, Bayelsa",
    description:
      "Custom-tailored Nigerian Senator wear, bespoke suits, and luxury ready-to-wear menswear handcrafted in Amassoma.",
    images: ["/vicks-clothier/web/Nick12.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <QueryProvider>
          <CartProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <CartDrawer />
          </CartProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
