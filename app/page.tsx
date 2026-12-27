import Link from "next/link";
import { ArrowRight, Calendar, Ruler, Scissors } from "lucide-react";
import {
  FEATURED_COLLECTIONS,
  LOOKBOOK_ITEMS,
  RTW_PRODUCTS,
} from "@/app/data/atelier-data";
import { GsapHero } from "@/app/components/home/gsap-hero";
import { EditorialReveal } from "@/app/components/motion/editorial-reveal";
import { Button } from "@/app/components/ui/button";
import { Badge } from "@/app/components/ui/badge";
import { formatNaira } from "@/app/lib/utils";

const previewProducts = RTW_PRODUCTS.slice(0, 3);
const signaturePieces = [
  LOOKBOOK_ITEMS.find((i) => i.id === "lb-13"),
  LOOKBOOK_ITEMS.find((i) => i.id === "lb-02"),
  LOOKBOOK_ITEMS.find((i) => i.id === "lb-03"),
  LOOKBOOK_ITEMS.find((i) => i.id === "lb-01"),
].filter((item): item is NonNullable<typeof item> => Boolean(item));

const heroImage = `/vicks-clothier/web/Nick3.jpg`;

export default function HomePage() {
  return (
    <div className="bg-background text-foreground">
      {/* 1. Full-Screen Editorial Hero */}
      <GsapHero heroImage={heroImage} />

      {/* 2. Featured Collections Grid */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <EditorialReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-brown">
              Curated Disciplines
            </p>
            <h2 className="mt-2 font-serif text-4xl font-medium tracking-tight sm:text-5xl">
              Featured Collections
            </h2>
          </div>
          <Link
            href="/lookbook"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-foreground hover:text-brown"
          >
            View Full Lookbook
            <ArrowRight className="h-4 w-4" />
          </Link>
        </EditorialReveal>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {FEATURED_COLLECTIONS.map((col, idx) => (
            <EditorialReveal key={col.id} delay={idx * 0.08}>
              <Link
                href={col.href}
                className="group block border border-border bg-surface-elevated transition-colors hover:border-charcoal"
              >
                <div className="aspect-[4/5] overflow-hidden bg-surface">
                  <img
                    src={col.image}
                    alt={col.title}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                    {col.category}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium">
                    {col.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {col.tagline}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-foreground group-hover:text-brown">
                    Inspect Pieces <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </EditorialReveal>
          ))}
        </div>
      </section>

      {/* 3. Signature Work Showcase */}
      <section className="border-y border-border bg-surface/60 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <EditorialReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Badge variant="gold">From the Cutting Table</Badge>
              <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight sm:text-5xl">
                Signature Commissions
              </h2>
            </div>
            <Link href="/bespoke">
              <Button variant="default" size="sm">
                Order Custom Fit
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </EditorialReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {signaturePieces.map((piece, idx) => (
              <EditorialReveal key={piece.id} delay={idx * 0.06}>
                <Link
                  href="/lookbook"
                  className="group block border border-border bg-surface-elevated transition-colors hover:border-charcoal"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-surface">
                    <img
                      src={piece.image}
                      alt={piece.title}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                      {piece.category}
                    </p>
                    <h3 className="mt-1 font-serif text-lg font-medium leading-snug">
                      {piece.title}
                    </h3>
                  </div>
                </Link>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Ready-to-Wear Capsule */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <EditorialReveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-brown">
              Ready to Ship · Amassoma
            </p>
            <h2 className="mt-2 font-serif text-4xl font-medium tracking-tight sm:text-5xl">
              Ready-to-Wear Capsule
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-foreground hover:text-brown"
          >
            Shop All Pieces <ArrowRight className="h-4 w-4" />
          </Link>
        </EditorialReveal>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {previewProducts.map((product, idx) => (
            <EditorialReveal key={product.id} delay={idx * 0.08}>
              <Link
                href="/shop"
                className="group block border border-border bg-surface-elevated p-4 transition-colors hover:border-charcoal"
              >
                <div className="aspect-[4/5] overflow-hidden bg-surface">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-xl font-medium">
                    {product.name}
                  </h3>
                  <span className="shrink-0 font-mono text-xs font-medium text-brown">
                    {formatNaira(product.priceNgn)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {product.fabric}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground group-hover:text-brown">
                  Order Now <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            </EditorialReveal>
          ))}
        </div>
      </section>

      {/* 5. Concise Brand Story & Bespoke Commission CTA */}
      <section className="border-t border-border bg-charcoal text-background">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <EditorialReveal className="space-y-5 lg:col-span-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-gold">
                Amassoma, Bayelsa State
              </p>
              <h2 className="font-serif text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl">
                Nigerian Heritage,{" "}
                <span className="italic text-gold">Architectural Cut.</span>
              </h2>
              <p className="max-w-lg text-sm leading-relaxed text-background/75 sm:text-base">
                Every Vick Jacobs garment is drafted to your posture—combining
                breathable tropical wools, 2-ply cottons, and clean handwork
                tailored for quiet authority.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/bespoke">
                  <Button variant="gold">Start Bespoke Order</Button>
                </Link>
                <Link href="/consultation">
                  <Button
                    variant="outline"
                    className="border-white/25 text-background hover:border-gold hover:bg-white/5 hover:text-gold"
                  >
                    Book Fitting
                  </Button>
                </Link>
              </div>
            </EditorialReveal>

            <EditorialReveal
              delay={0.1}
              className="grid gap-6 border border-white/15 bg-white/[0.03] p-6 sm:grid-cols-3 lg:col-span-6"
            >
              <div className="space-y-2">
                <Scissors className="h-5 w-5 text-gold" />
                <h3 className="font-serif text-xl">1. Choose Style</h3>
                <p className="text-xs leading-relaxed text-background/65">
                  Senator sets, suiting, or streetwear cut to your vision.
                </p>
              </div>
              <div className="space-y-2">
                <Ruler className="h-5 w-5 text-gold" />
                <h3 className="font-serif text-xl">2. Measure</h3>
                <p className="text-xs leading-relaxed text-background/65">
                  Submit 9+ measurements online or visit us in Amassoma.
                </p>
              </div>
              <div className="space-y-2">
                <Calendar className="h-5 w-5 text-gold" />
                <h3 className="font-serif text-xl">3. Fit &amp; Ship</h3>
                <p className="text-xs leading-relaxed text-background/65">
                  14–21 day bespoke turnaround with nationwide delivery.
                </p>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
