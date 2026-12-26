"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import { Maximize2, ZoomIn, ZoomOut } from "lucide-react";
import { useLookbook } from "@/app/hooks/use-lookbook";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/app/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import type { LookbookItem } from "@/app/types/atelier";
import Link from "next/link";

const CATEGORIES = [
  "All",
  "Traditional / Native",
  "Formal Suits",
  "Casual Luxury",
  "Streetwear",
];

function LookbookContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category");
  const [category, setCategory] = useState(
    initialCat && CATEGORIES.includes(initialCat) ? initialCat : "All"
  );
  const [selectedItem, setSelectedItem] = useState<LookbookItem | null>(null);
  const [activeImage, setActiveImage] = useState<string>("");
  const [zoomed, setZoomed] = useState(false);
  const [panOrigin, setPanOrigin] = useState({ x: 50, y: 50 });

  const { data: items = [], isLoading } = useLookbook(category);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPanOrigin({ x, y });
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
      <div className="max-w-2xl space-y-4">
        <Badge variant="gold">Editorial Archive</Badge>
        <h1 className="font-serif text-5xl font-medium tracking-tight sm:text-6xl">
          The Lookbook
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          Explore signature Senator ensembles, full-canvas suiting, and casual
          luxury. Select any plate to inspect fabric weave, lapel roll, and
          hand-piped details up close.
        </p>
      </div>

      <div className="mt-12">
        <Tabs value={category} onValueChange={setCategory}>
          <TabsList>
            {CATEGORIES.map((cat) => (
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
          {items.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              onClick={() => {
                setSelectedItem(item);
                setActiveImage(item.image);
                setZoomed(false);
              }}
              className="group cursor-pointer border border-border bg-surface-elevated transition-colors hover:border-charcoal"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                {item.gallery && item.gallery.length > 1 && (
                  <span className="absolute left-3 top-3 border border-border bg-background/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-brown">
                    {item.gallery.length} Angles
                  </span>
                )}
                <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center border border-border bg-background/90 text-foreground opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" />
                </div>
              </div>
              <div className="p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                  {item.category}
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-medium">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  {item.fabric}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {/* High-Resolution Fabric Detail Zoom Modal */}
      <Dialog
        open={Boolean(selectedItem)}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedItem(null);
            setZoomed(false);
          }
        }}
      >
        <DialogContent className="p-0 overflow-hidden">
          {selectedItem && (
            <div className="grid md:grid-cols-12">
              <div
                onMouseMove={handleMouseMove}
                onClick={() => setZoomed((z) => !z)}
                className="relative aspect-[4/5] max-h-[82vh] w-full overflow-hidden bg-charcoal md:col-span-7 cursor-zoom-in"
              >
                <img
                  src={activeImage || selectedItem.image}
                  alt={selectedItem.title}
                  style={
                    zoomed
                      ? {
                          transform: "scale(2.35)",
                          transformOrigin: `${panOrigin.x}% ${panOrigin.y}%`,
                        }
                      : undefined
                  }
                  className="h-full w-full object-cover object-top transition-transform duration-200"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoomed((z) => !z);
                  }}
                  className="absolute bottom-4 left-4 inline-flex items-center gap-2 border border-white/25 bg-charcoal/85 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-background backdrop-blur-sm cursor-pointer"
                >
                  {zoomed ? (
                    <>
                      <ZoomOut className="h-3.5 w-3.5 text-gold" />
                      Reset 1x View
                    </>
                  ) : (
                    <>
                      <ZoomIn className="h-3.5 w-3.5 text-gold" />
                      Zoom Fabric 2.3x
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-col justify-between p-8 md:col-span-5">
                <div className="space-y-5">
                  <DialogHeader>
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold">
                      {selectedItem.category}
                    </p>
                    <DialogTitle className="text-3xl">
                      {selectedItem.title}
                    </DialogTitle>
                    <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                      {selectedItem.subtitle}
                    </p>
                  </DialogHeader>

                  <div className="space-y-3 border-t border-border pt-5 text-sm">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                        Textile
                      </p>
                      <p className="mt-0.5 font-medium">
                        {selectedItem.fabric}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                        Provenance
                      </p>
                      <p className="mt-0.5 font-medium">
                        {selectedItem.origin}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                        Tailoring Notes
                      </p>
                      <p className="mt-1 leading-relaxed text-muted-foreground">
                        {selectedItem.craftNotes}
                      </p>
                    </div>
                    {selectedItem.gallery && selectedItem.gallery.length > 1 && (
                      <div>
                        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                          Additional Angles ({selectedItem.gallery.length})
                        </p>
                        <div className="grid grid-cols-4 gap-2">
                          {selectedItem.gallery.map((src, i) => (
                            <button
                              key={`${src}-${i}`}
                              type="button"
                              onClick={() => {
                                setActiveImage(src);
                                setZoomed(false);
                              }}
                              className={`aspect-square overflow-hidden border cursor-pointer ${
                                (activeImage || selectedItem.image) === src
                                  ? "border-charcoal ring-1 ring-gold"
                                  : "border-border opacity-75 hover:opacity-100"
                              }`}
                            >
                              <img
                                src={src}
                                alt={`${selectedItem.title} angle ${i + 1}`}
                                className="h-full w-full object-cover object-top"
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-8 space-y-3 border-t border-border pt-6">
                  <Link href="/bespoke" className="block">
                    <Button className="w-full">
                      Commission Similar Piece
                    </Button>
                  </Link>
                  <Link href="/consultation" className="block">
                    <Button variant="outline" className="w-full">
                      Book Fabric Consultation
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function LookbookPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-6 py-24 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Loading Atelier Lookbook...
        </div>
      }
    >
      <LookbookContent />
    </Suspense>
  );
}
