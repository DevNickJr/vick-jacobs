import Link from "next/link";
import { ArrowRight, Calendar, Ruler, Scissors } from "lucide-react";
import {
  FEATURED_COLLECTIONS,
  RTW_PRODUCTS,
} from "@/app/data/atelier-data";
import { GsapHero } from "@/app/components/home/gsap-hero";
import { AtelierReelsSection } from "@/app/components/home/atelier-reels";
import { EditorialReveal } from "@/app/components/motion/editorial-reveal";
import { Button } from "@/app/components/ui/button";
import { Badge } from "@/app/components/ui/badge";
import { formatNaira } from "@/app/lib/utils";

const previewProducts = RTW_PRODUCTS.slice(0, 3);
const heroImage = `/vicks-clothier/web/Nick3.jpg`;

export default function HomePage() {
  return (
    <div className="bg-background text-foreground">
      {/* 1. Full-Screen Editorial Hero */}
      <GsapHero heroImage={heroImage} />

      {/* 2. Brand Story: Craftsmanship in Amassoma */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <EditorialReveal className="lg:col-span-6">
            <div className="relative border border-border bg-surface p-4">
              <img
                src="/vicks-clothier/web/Nick6.jpg"
                alt="Vick Jacobs Amassoma Atelier Tailoring"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <div className="mt-4 flex items-center justify-between border-t border-border pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                <span>Amassoma Atelier · Bayelsa</span>
                <span>18+ Hours Hand-Finishing</span>
              </div>
            </div>
          </EditorialReveal>

          <EditorialReveal delay={0.12} className="space-y-6 lg:col-span-6">
            <Badge variant="gold">The Atelier Story</Badge>
            <h2 className="font-serif text-4xl font-medium leading-[1.12] tracking-tight sm:text-5xl">
              Nigerian Heritage,{" "}
              <span className="italic text-brown">Architectural Cut.</span>
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Founded in Amassoma, Bayelsa State,{" "}
              <strong className="font-medium text-foreground">
                Vick Jacobs
              </strong>{" "}
              exists for men who value restraint, proportion, and permanence.
              Whether drafting a ceremonial Senator two-piece or pad-stitching a
              double-breasted wool-silk lapel, every garment starts as a blank
              sheet of pattern paper shaped to your posture.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              We source breathable tropical wools, 2-ply Egyptian cottons, and
              hand-loomed linens suited to the warmth of the Niger Delta—without
              sacrificing razor-sharp drape.
            </p>
            <div className="grid grid-cols-2 gap-6 border-t border-border pt-6">
              <div>
                <p className="font-serif text-3xl font-medium text-foreground">
                  9+
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  Anatomical Measurements
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl font-medium text-foreground">
                  14–21 Days
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  Bespoke Turnaround
                </p>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* 3. Featured Collections Grid */}
      <section className="border-y border-border bg-surface/70 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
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

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {FEATURED_COLLECTIONS.map((col, idx) => (
              <EditorialReveal key={col.id} delay={idx * 0.1}>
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
        </div>
      </section>

      {/* 4. Atelier Reels & Behind the Scenes */}
      <AtelierReelsSection />

      {/* 5. Bespoke Experience & Ready-to-Wear Preview */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <EditorialReveal className="grid gap-8 border border-border bg-charcoal p-8 text-background lg:grid-cols-3 lg:p-12">
          <div className="space-y-3 border-b border-white/10 pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
            <Scissors className="h-6 w-6 text-gold" />
            <h3 className="font-serif text-2xl">1. Select Your Silhouette</h3>
            <p className="text-sm leading-relaxed text-background/70">
              Choose from Senator native sets, peak-lapel suiting, or relaxed
              linen ensembles and share inspiration photos.
            </p>
          </div>
          <div className="space-y-3 border-b border-white/10 pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
            <Ruler className="h-6 w-6 text-gold" />
            <h3 className="font-serif text-2xl">2. Precision Measurements</h3>
            <p className="text-sm leading-relaxed text-background/70">
              Submit your exact measurements online with our guided form or book
              a private fitting at our Amassoma studio.
            </p>
          </div>
          <div className="flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <Calendar className="h-6 w-6 text-gold" />
              <h3 className="font-serif text-2xl">3. Fitting &amp; Delivery</h3>
              <p className="text-sm leading-relaxed text-background/70">
                Experience a basted fitting in person or over video before final
                pressing and nationwide dispatch.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/bespoke">
                <Button variant="gold" size="sm">
                  Start Bespoke Order
                </Button>
              </Link>
              <Link href="/consultation">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-white/25 text-background hover:border-gold hover:bg-white/5 hover:text-gold"
                >
                  Book Consultation
                </Button>
              </Link>
            </div>
          </div>
        </EditorialReveal>

        {/* Ready-to-Wear Highlight */}
        <div className="mt-24">
          <EditorialReveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-brown">
                Immediate Dispatch
              </p>
              <h2 className="mt-2 font-serif text-4xl font-medium tracking-tight">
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

          <div className="mt-10 grid gap-8 md:grid-cols-3">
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
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-xl font-medium">
                      {product.name}
                    </h3>
                    <span className="font-mono text-xs font-medium text-brown">
                      {formatNaira(product.priceNgn)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {product.fabric}
                  </p>
                </Link>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
