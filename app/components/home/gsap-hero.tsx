"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/app/components/ui/button";

interface GsapHeroProps {
  heroImage: string;
}

export function GsapHero({ heroImage }: GsapHeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-stagger",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );

      if (imageRef.current && containerRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.08, opacity: 0.85 },
          {
            scale: 1.02,
            opacity: 1,
            duration: 1.1,
            ease: "power2.out",
          }
        );

        gsap.to(imageRef.current, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[calc(100vh-5rem)] overflow-hidden border-b border-border bg-charcoal text-background"
    >
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl grid-cols-1 lg:grid-cols-12">
        {/* Left Editorial Typography */}
        <div className="relative z-10 flex flex-col justify-between px-6 py-14 lg:col-span-6 lg:px-10 lg:py-20">
          <div className="hero-stagger inline-flex w-fit items-center gap-2 border border-gold/40 bg-gold/10 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.26em] text-gold">
            <Sparkles className="h-3 w-3" />
            Yenagoa, Bayelsa State · Est. Atelier
          </div>

          <div className="my-10 space-y-6">
            <h1 className="hero-stagger font-serif text-5xl font-medium leading-[1.03] tracking-tight sm:text-6xl lg:text-7xl">
              Tailored for{" "}
              <span className="italic text-gold">Quiet Authority.</span>
            </h1>
            <p className="hero-stagger max-w-lg text-base leading-relaxed text-background/75 sm:text-lg">
              Custom-tailored Nigerian Senator wear, executive full-canvas
              suiting, and refined casual luxury—handcrafted stitch by stitch in
              Yenagoa for the modern gentleman.
            </p>
            <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
              <Link href="/bespoke">
                <Button variant="gold" size="lg">
                  Commission Bespoke
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/lookbook">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-background/30 text-background hover:border-gold hover:bg-background/5 hover:text-gold"
                >
                  Explore Lookbook
                </Button>
              </Link>
            </div>
          </div>

          <div className="hero-stagger grid grid-cols-3 gap-6 border-t border-white/10 pt-8 text-xs">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                01 · Craft
              </p>
              <p className="mt-1 text-background/80">Hand-Cut Patterns</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                02 · Textiles
              </p>
              <p className="mt-1 text-background/80">Super 150s &amp; Linen</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                03 · Fittings
              </p>
              <p className="mt-1 text-background/80">Yenagoa &amp; Virtual</p>
            </div>
          </div>
        </div>

        {/* Right Full-Height Signature Outfit Showcase */}
        <div className="relative min-h-[540px] overflow-hidden border-t border-white/10 lg:col-span-6 lg:min-h-[calc(100vh-5rem)] lg:border-l lg:border-t-0">
          <div ref={imageRef} className="absolute inset-0">
            <img
              src={heroImage}
              alt="Vick Jacobs Signature Bespoke Menswear"
              className="h-full w-full object-cover object-top"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/15 to-transparent lg:bg-gradient-to-r lg:from-charcoal/55 lg:via-transparent lg:to-transparent" />
          </div>
          <div className="absolute bottom-6 left-6 right-6 z-10 flex items-end justify-between border border-white/15 bg-charcoal/80 px-5 py-4 backdrop-blur-md">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                Signature Piece
              </p>
              <p className="mt-0.5 font-serif text-xl text-background">
                Atelier Archive · Monochrome Bouclé
              </p>
            </div>
            <Link
              href="/lookbook"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold hover:underline"
            >
              View Plate &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
