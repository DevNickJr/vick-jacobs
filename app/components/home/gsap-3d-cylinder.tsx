"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ChevronLeft, ChevronRight, Pause, Play, ArrowUpRight } from "lucide-react";
import type { LookbookItem } from "@/app/types/atelier";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";

interface Gsap3DCylinderProps {
  items: LookbookItem[];
}

export function Gsap3DCylinder({ items }: Gsap3DCylinderProps) {
  const ringRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoSpin, setAutoSpin] = useState(true);
  const angleRef = useRef(0);
  const dragStartRef = useRef<number | null>(null);

  const count = items.length;
  const stepAngle = 360 / count;
  const radius = 420;

  const rotateTo = (nextAngle: number) => {
    angleRef.current = nextAngle;
    if (ringRef.current) {
      gsap.to(ringRef.current, {
        rotateY: nextAngle,
        duration: 0.9,
        ease: "power3.out",
      });
    }
    const normalized = (((-Math.round(nextAngle / stepAngle)) % count) + count) % count;
    setActiveIndex(normalized);
  };

  const handleStep = (dir: 1 | -1) => {
    setAutoSpin(false);
    rotateTo(angleRef.current - dir * stepAngle);
  };

  useEffect(() => {
    if (!autoSpin) return;
    const id = setInterval(() => {
      rotateTo(angleRef.current - stepAngle);
    }, 3400);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoSpin, stepAngle]);

  useEffect(() => {
    const stage = stageRef.current;
    const ring = ringRef.current;
    if (!stage || !ring) return;

    const tiltX = gsap.quickTo(ring, "rotateX", {
      duration: 0.6,
      ease: "power3.out",
    });

    const onMove = (e: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      tiltX(-ny * 10);
    };
    const onLeave = () => tiltX(0);

    stage.addEventListener("mousemove", onMove);
    stage.addEventListener("mouseleave", onLeave);
    return () => {
      stage.removeEventListener("mousemove", onMove);
      stage.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const activeItem = items[activeIndex] || items[0];

  return (
    <section className="overflow-hidden border-y border-border bg-charcoal py-20 text-background lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Badge variant="gold">360° Cylindrical Runway</Badge>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight sm:text-5xl">
              Curved Lookbook Carousel
            </h2>
            <p className="mt-2 max-w-lg text-sm text-background/70">
              Drag horizontally or use the controls to orbit our signature
              garments in 3D space.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => handleStep(-1)}
              aria-label="Previous garment"
              className="border-white/25 text-background hover:border-gold hover:bg-white/5 hover:text-gold"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setAutoSpin((s) => !s)}
              aria-label={autoSpin ? "Pause rotation" : "Resume rotation"}
              className="border-white/25 text-background hover:border-gold hover:bg-white/5 hover:text-gold"
            >
              {autoSpin ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => handleStep(1)}
              aria-label="Next garment"
              className="border-white/25 text-background hover:border-gold hover:bg-white/5 hover:text-gold"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* 3D Cylindrical Stage */}
        <div
          ref={stageRef}
          style={{ perspective: "1800px" }}
          onPointerDown={(e) => {
            dragStartRef.current = e.clientX;
            setAutoSpin(false);
          }}
          onPointerUp={(e) => {
            if (dragStartRef.current === null) return;
            const delta = e.clientX - dragStartRef.current;
            dragStartRef.current = null;
            if (Math.abs(delta) > 30) {
              rotateTo(angleRef.current + (delta > 0 ? stepAngle : -stepAngle));
            }
          }}
          className="relative mt-14 flex h-[430px] w-full cursor-grab items-center justify-center active:cursor-grabbing sm:h-[490px]"
        >
          <div
            ref={ringRef}
            style={{
              transformStyle: "preserve-3d",
              width: "240px",
              height: "330px",
            }}
            className="relative will-change-transform"
          >
            {items.map((item, idx) => {
              const theta = idx * stepAngle;
              const isFront = idx === activeIndex;
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    setAutoSpin(false);
                    rotateTo(-theta);
                  }}
                  style={{
                    transform: `rotateY(${theta}deg) translateZ(${radius}px)`,
                    backfaceVisibility: "hidden",
                  }}
                  className={`absolute inset-0 cursor-pointer overflow-hidden border transition-colors duration-500 ${
                    isFront
                      ? "border-gold shadow-[0_25px_70px_-15px_rgba(176,141,87,0.35)]"
                      : "border-white/15 opacity-80 hover:opacity-100"
                  } bg-charcoal`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    draggable={false}
                    className="h-full w-full object-cover object-top select-none"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold">
                      {item.category}
                    </p>
                    <p className="mt-0.5 truncate font-serif text-base text-background">
                      {item.title}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Plate Details Bar */}
        {activeItem && (
          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                {activeItem.category} · Plate {activeIndex + 1} / {count}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-medium">
                {activeItem.title}
              </h3>
              <p className="text-xs text-background/65">{activeItem.fabric}</p>
            </div>
            <div className="flex gap-3">
              <Link href="/lookbook">
                <Button variant="gold" size="sm">
                  Inspect in Lookbook
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
              <Link href="/bespoke">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-white/25 text-background hover:border-gold hover:bg-white/5 hover:text-gold"
                >
                  Commission This Cut
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
