"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/app/components/ui/button";

interface GsapHeroProps {
  heroImage: string;
}

export function GsapHero({ heroImage: herr }: GsapHeroProps) {
  const [randomNum, setRandomNum] = useState<number | null>(3);

  useEffect(() => {
    setRandomNum(Math.floor(Math.random() * 12) + 1);
  }, []);

  const heroImage = `/vicks-clothier/web/Nick${(randomNum == 8 || randomNum == 6) ? 3 : randomNum}.jpg`;

  const containerRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const goldLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      if (imageWrapRef.current && imgRef.current) {
        tl.fromTo(
          imageWrapRef.current,
          { clipPath: "inset(12% 0% 12% 0%)", opacity: 0.4 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.15,
            ease: "power4.out",
            clearProps: "clipPath,opacity",
          },
          0
        ).fromTo(
          imgRef.current,
          { scale: 1.14 },
          {
            scale: 1,
            duration: 1.4,
            ease: "power3.out",
          },
          0
        );
      }

      if (goldLineRef.current) {
        tl.fromTo(
          goldLineRef.current,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.9, ease: "power3.inOut" },
          0.15
        );
      }

      tl.fromTo(
        ".hero-stagger",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.11,
          clearProps: "transform,opacity",
        },
        0.1
      );

      if (imgRef.current && containerRef.current) {
        gsap.to(imgRef.current, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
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
            Amassoma, Bayelsa State · Est. Atelier
          </div>

          <div className="my-10 space-y-6">
            <div
              ref={goldLineRef}
              className="h-[1px] w-20 bg-gold"
              aria-hidden="true"
            />
            <h1 className="hero-stagger font-serif text-5xl font-medium leading-[1.03] tracking-tight sm:text-6xl lg:text-7xl">
              Tailored for{" "}
              <span className="italic text-gold">Quiet Authority.</span>
            </h1>
            <p className="hero-stagger max-w-lg text-base leading-relaxed text-background/75 sm:text-lg">
              Custom-tailored Nigerian Senator wear, executive full-canvas
              suiting, and refined casual luxury—handcrafted stitch by stitch in
              Amassoma for the modern gentleman.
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
              <p className="mt-1 text-background/80">Amassoma &amp; Virtual</p>
            </div>
          </div>
        </div>

        {/* Right Full-Height Signature Outfit Showcase */}
        <div className="relative min-h-[540px] overflow-hidden border-t border-white/10 lg:col-span-6 lg:min-h-[calc(100vh-5rem)] lg:border-l lg:border-t-0">
          <div ref={imageWrapRef} className="absolute inset-0">
            <img
              ref={imgRef}
              src={heroImage || herr}
              alt="Vick Jacobs Signature Bespoke Menswear"
              className="h-full w-full object-cover object-top will-change-transform"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/15 to-transparent lg:bg-gradient-to-r lg:from-charcoal/55 lg:via-transparent lg:to-transparent" />
          </div>
          <div className="hero-stagger absolute bottom-6 left-6 right-6 z-10 flex items-end justify-between border border-white/15 bg-charcoal/80 px-5 py-4 backdrop-blur-md">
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
