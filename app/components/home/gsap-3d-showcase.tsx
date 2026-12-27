"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import type { LookbookItem } from "@/app/types/atelier";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";

interface Gsap3DShowcaseProps {
  pieces: LookbookItem[];
}

function Tilt3DCard({ piece }: { piece: LookbookItem }) {
  const cardRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    gsap.set(card, { transformPerspective: 1200 });

    const rotX = gsap.quickTo(card, "rotateX", {
      duration: 0.45,
      ease: "power3.out",
    });
    const rotY = gsap.quickTo(card, "rotateY", {
      duration: 0.45,
      ease: "power3.out",
    });
    const scale = gsap.quickTo(card, "scale", {
      duration: 0.45,
      ease: "power3.out",
    });

    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rotY(nx * 16);
      rotX(-ny * 12);
      scale(1.02);
    };

    const onLeave = () => {
      rotY(0);
      rotX(0);
      scale(1);
    };

    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", onLeave);

    return () => {
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <Link
      ref={cardRef}
      href="/lookbook"
      style={{
        transformStyle: "preserve-3d",
      }}
      className="showcase-3d-card group block border border-border bg-surface-elevated transition-colors hover:border-charcoal will-change-transform"
    >
      <div className="aspect-[3/4] overflow-hidden bg-surface">
        <img
          src={piece.image}
          alt={piece.title}
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div
        style={{ transform: "translateZ(24px)" }}
        className="p-4 bg-surface-elevated"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
          {piece.category}
        </p>
        <h3 className="mt-1 font-serif text-lg font-medium leading-snug">
          {piece.title}
        </h3>
      </div>
    </Link>
  );
}

export function Gsap3DShowcase({ pieces }: Gsap3DShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".showcase-3d-card",
        {
          opacity: 0,
          y: 50,
          rotateY: 18,
          rotateX: 10,
          z: -100,
          transformPerspective: 1200,
        },
        {
          opacity: 1,
          y: 0,
          rotateY: 0,
          rotateX: 0,
          z: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ perspective: "1400px" }}
      className="border-y border-border bg-surface/60 py-20 lg:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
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
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pieces.map((piece) => (
            <Tilt3DCard key={piece.id} piece={piece} />
          ))}
        </div>
      </div>
    </section>
  );
}
