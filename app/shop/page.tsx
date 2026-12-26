"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Landmark, ShieldCheck, ShoppingBag } from "lucide-react";
import { useProducts } from "@/app/hooks/use-shop";
import { useCart } from "@/app/providers/cart-provider";
import { ATELIER_BANK_DETAILS } from "@/app/data/atelier-data";
import { cn, formatNaira } from "@/app/lib/utils";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import type { GarmentSize, Product } from "@/app/types/atelier";

const SHOP_CATEGORIES = [
  "All",
  "Traditional / Native",
  "Formal Suits",
  "Casual Luxury",
  "Streetwear",
  "Shirts & Trousers",
];

function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<GarmentSize>(
    product.sizes[1] || product.sizes[0]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col border border-border bg-surface-elevated"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-surface">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
        />
        <span className="absolute left-3 top-3 border border-border bg-background/95 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-brown">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-start justify-between gap-4">
            <h2 className="font-serif text-2xl font-medium leading-snug">
              {product.name}
            </h2>
            <span className="shrink-0 font-mono text-sm font-medium text-brown">
              {formatNaira(product.priceNgn)}
            </span>
          </div>
          <p className="mt-1 font-mono text-[11px] text-muted-foreground">
            {product.fabric}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>
        </div>

        <div className="mt-6 space-y-4 border-t border-border pt-5">
          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Select Size
            </p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={cn(
                    "h-9 min-w-[40px] border px-2.5 font-mono text-xs transition-colors cursor-pointer",
                    selectedSize === size
                      ? "border-charcoal bg-charcoal text-background"
                      : "border-border bg-background text-foreground hover:border-charcoal"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <Button
            className="w-full"
            onClick={() => addItem(product, selectedSize)}
          >
            <ShoppingBag className="h-4 w-4" />
            Add to Bag — Size {selectedSize}
          </Button>
          <p className="text-center font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            {product.leadTime}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function ShopPage() {
  const [category, setCategory] = useState("All");
  const { data: products = [], isLoading } = useProducts(category);

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="space-y-4 lg:col-span-7">
          <Badge variant="gold">Ready-to-Wear Capsule</Badge>
          <h1 className="font-serif text-5xl font-medium tracking-tight sm:text-6xl">
            Atelier Shop
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
            Standard-sized Senator ensembles, crisp Egyptian cotton dress
            shirts, and Gurkha trousers cut to our Amassoma house block. Book
            your pieces and complete payment via direct bank transfer.
          </p>
        </div>

        <div className="border border-border bg-surface p-5 lg:col-span-5">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-brown">
            <Landmark className="h-4 w-4 text-gold" />
            Direct Transfer Checkout
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Pay directly to{" "}
            <strong className="text-foreground">
              {ATELIER_BANK_DETAILS.bankName} (
              {ATELIER_BANK_DETAILS.accountNumber})
            </strong>{" "}
            at checkout. Instant Paystack &amp; Flutterwave card rails arriving
            soon.
          </p>
          <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-gold" />
            Complimentary hem adjustment in Amassoma
          </p>
        </div>
      </div>

      <div className="mt-12">
        <Tabs value={category} onValueChange={setCategory}>
          <TabsList>
            {SHOP_CATEGORIES.map((cat) => (
              <TabsTrigger key={cat} value={cat}>
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {isLoading ? (
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="aspect-[4/5] animate-pulse border border-border bg-surface"
            />
          ))}
        </div>
      ) : (
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
