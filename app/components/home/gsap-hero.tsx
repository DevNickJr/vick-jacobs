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
  const stageRef = useRef<HTMLDivElement>(null);
  const card3dRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const plaqueRef = useRef<HTMLDivElement>(null);
  const goldLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      if (card3dRef.current && imgRef.current) {
        gsap.set(card3dRef.current, { transformPerspective: 1200 });

        tl.fromTo(
          card3dRef.current,
          {
            y: 28,
            scale: 0.96,
            opacity: 0,
          },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 1.1,
            ease: "power4.out",
          },
          0
        ).fromTo(
          imgRef.current,
          { scale: 1.12 },
          { scale: 1.03, duration: 1.3, ease: "power3.out" },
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
        {
          y: 32,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          clearProps: "transform,opacity",
        },
        0.1
      );

      // Subtle vertical image parallax only (keeps 3D card upright & straight)
      if (imgRef.current && containerRef.current) {
        gsap.to(imgRef.current, {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Interactive 3D cursor-following tilt across the entire hero section
      const heroEl = containerRef.current;
      const card = card3dRef.current;
      const plaque = plaqueRef.current;

      if (heroEl && card) {
        const rotX = gsap.quickTo(card, "rotateX", {
          duration: 0.45,
          ease: "power3.out",
        });
        const rotY = gsap.quickTo(card, "rotateY", {
          duration: 0.45,
          ease: "power3.out",
        });
        const plaqueX = plaque
          ? gsap.quickTo(plaque, "x", { duration: 0.45, ease: "power3.out" })
          : null;
        const plaqueY = plaque
          ? gsap.quickTo(plaque, "y", { duration: 0.45, ease: "power3.out" })
          : null;

        const handleMove = (e: MouseEvent) => {
          const rect = heroEl.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          rotY(nx * 16);
          rotX(-ny * 12);
          plaqueX?.(nx * 20);
          plaqueY?.(ny * 12);
        };

        const handleLeave = () => {
          rotY(0);
          rotX(0);
          plaqueX?.(0);
          plaqueY?.(0);
        };

        heroEl.addEventListener("mousemove", handleMove);
        heroEl.addEventListener("mouseleave", handleLeave);

        return () => {
          heroEl.removeEventListener("mousemove", handleMove);
          heroEl.removeEventListener("mouseleave", handleLeave);
        };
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

        {/* Right 3D Perspective Garment Stage */}
        <div
          ref={stageRef}
          style={{ perspective: "1200px" }}
          className="relative flex min-h-[540px] items-center justify-center overflow-hidden border-t border-white/10 p-6 lg:col-span-6 lg:min-h-[calc(100vh-5rem)] lg:border-l lg:border-t-0 lg:p-10"
        >
          <div
            ref={card3dRef}
            style={{ transformStyle: "preserve-3d" }}
            className="relative h-[500px] w-full max-w-lg border border-gold/30 bg-charcoal shadow-2xl will-change-transform lg:h-[640px]"
          >
            <div className="absolute inset-0 overflow-hidden">
              <img
                ref={imgRef}
                src={heroImage}
                alt="Vick Jacobs Signature Bespoke Menswear"
                className="h-full w-full object-cover object-top will-change-transform"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/10 to-transparent" />
            </div>

            {/* Inner 3D Gold Architectural Frame */}
            <div
              style={{ transform: "translateZ(24px)" }}
              className="pointer-events-none absolute inset-4 border border-gold/25"
            />

            {/* Floating 3D Caption Plaque */}
            <div
              ref={plaqueRef}
              style={{ transform: "translateZ(48px)" }}
              className="absolute bottom-6 left-6 right-6 z-10 flex items-end justify-between border border-white/15 bg-charcoal/85 px-5 py-4 backdrop-blur-md shadow-xl"
            >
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
      </div>
    </section>
  );
}
