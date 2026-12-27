"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import type { LookbookItem } from "@/app/types/atelier";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";

interface GsapZDepthGalleryProps {
  items: LookbookItem[];
}

const LANE_OFFSETS = [
  { x: -240, y: -24 },
  { x: 240, y: -16 },
  { x: -200, y: 36 },
  { x: 220, y: 28 },
  { x: 0, y: 0 },
];

export function GsapZDepthGallery({ items }: GsapZDepthGalleryProps) {
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".z-depth-card");
      const total = cards.length;
      const isMobile = window.innerWidth < 640;

      cards.forEach((card, idx) => {
        const offset = LANE_OFFSETS[idx % LANE_OFFSETS.length];
        gsap.set(card, {
          xPercent: -50,
          yPercent: -50,
          x: isMobile ? offset.x * 0.28 : offset.x,
          y: isMobile ? offset.y * 0.5 : offset.y,
          z: -700,
          scale: 0.65,
          opacity: 0,
          force3D: true,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: `+=${total * 450}`,
          scrub: 1.1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      cards.forEach((card, i) => {
        const startAt = i * 0.7;
        tl.to(
          card,
          {
            z: 0,
            scale: 1,
            opacity: 1,
            duration: 0.85,
            ease: "power1.out",
          },
          startAt
        ).to(
          card,
          {
            z: 240,
            scale: 1.12,
            opacity: 0,
            duration: 0.75,
            ease: "power1.in",
          },
          startAt + 0.85
        );
      });
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={triggerRef}
      className="relative h-screen w-full overflow-hidden border-b border-border bg-surface text-foreground"
    >
      {/* Center Editorial Header */}
      <div className="pointer-events-none absolute inset-x-0 top-10 z-20 mx-auto flex max-w-7xl flex-col items-center px-6 text-center">
        <Badge variant="gold">Scroll-Driven Z-Axis Gallery</Badge>
        <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight sm:text-5xl">
          Depth of Craft
        </h2>
        <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          Scroll to glide through the Amassoma Archive
        </p>
      </div>

      {/* 3D Z-Axis Tunnel Stage */}
      <div
        style={{
          perspective: "1200px",
          transformStyle: "preserve-3d",
        }}
        className="relative flex h-full w-full items-center justify-center"
      >
        {items.slice(0, 5).map((item) => (
          <Link
            key={item.id}
            href="/lookbook"
            style={{
              left: "50%",
              top: "52%",
              backfaceVisibility: "hidden",
            }}
            className="z-depth-card group absolute w-[240px] border border-border bg-surface-elevated p-3 shadow-2xl will-change-transform sm:w-[290px]"
          >
            <div className="aspect-[3/4] overflow-hidden bg-surface">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="pt-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold">
                {item.category}
              </p>
              <p className="mt-0.5 font-serif text-lg font-medium leading-tight">
                {item.title}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom Action Bar */}
      <div className="absolute bottom-8 inset-x-0 z-20 flex justify-center px-6">
        <Link href="/shop">
          <Button variant="default" size="sm">
            Shop Ready-to-Wear
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
