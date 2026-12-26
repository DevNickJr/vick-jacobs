"use client";

import { useState } from "react";
import { Film, Volume2, VolumeX } from "lucide-react";
import {
  ATELIER_REELS,
  FOUNDER_BTS_STILLS,
  type AtelierReel,
} from "@/app/data/atelier-data";
import { cn } from "@/app/lib/utils";
import { Badge } from "@/app/components/ui/badge";
import { EditorialReveal } from "@/app/components/motion/editorial-reveal";

const REEL_TABS = [
  "All Reels",
  "Garment Showcases",
  "Behind the Scenes & Founder",
] as const;

function ReelCard({ reel }: { reel: AtelierReel }) {
  const [muted, setMuted] = useState(true);

  return (
    <div className="group flex flex-col border border-border bg-surface-elevated">
      <div className="relative aspect-[9/14] overflow-hidden bg-charcoal">
        <video
          src={reel.src}
          poster={reel.poster}
          muted={muted}
          loop
          playsInline
          controls
          preload="metadata"
          className="h-full w-full object-cover"
        />
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? "Unmute video" : "Mute video"}
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center border border-white/25 bg-charcoal/80 text-background backdrop-blur-sm transition-colors hover:border-gold hover:text-gold cursor-pointer"
        >
          {muted ? (
            <VolumeX className="h-3.5 w-3.5" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 text-gold" />
          )}
        </button>
      </div>
      <div className="p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
          {reel.category}
        </p>
        <h3 className="mt-1.5 font-serif text-xl font-medium">{reel.title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          {reel.caption}
        </p>
      </div>
    </div>
  );
}

export function AtelierReelsSection() {
  const [activeTab, setActiveTab] =
    useState<(typeof REEL_TABS)[number]>("All Reels");

  const filteredReels =
    activeTab === "All Reels"
      ? ATELIER_REELS
      : ATELIER_REELS.filter((r) => r.category === activeTab);

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-28">
      <EditorialReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="space-y-3">
          <Badge variant="gold">
            <Film className="mr-1.5 h-3 w-3" />
            In Motion · Amassoma Studio
          </Badge>
          <h2 className="font-serif text-4xl font-medium tracking-tight sm:text-5xl">
            Atelier Reels &amp; Behind the Scenes
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            Garments in motion, late-night stitching at the machine, and
            off-duty moments with our founder.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {REEL_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={cn(
                "border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer",
                activeTab === tab
                  ? "border-charcoal bg-charcoal text-background"
                  : "border-border bg-background text-muted-foreground hover:border-charcoal hover:text-foreground"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </EditorialReveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredReels.map((reel) => (
          <ReelCard key={reel.id} reel={reel} />
        ))}
      </div>

      {/* Founder & Atelier Crest Stills */}
      <EditorialReveal className="mt-16 border-t border-border pt-14">
        <div className="mb-8 flex items-baseline justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brown">
              Studio Life &amp; Identity
            </p>
            <h3 className="mt-1 font-serif text-3xl font-medium">
              The Founder &amp; The Crest
            </h3>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {FOUNDER_BTS_STILLS.map((still) => (
            <div
              key={still.id}
              className="border border-border bg-surface-elevated p-4"
            >
              <div className="aspect-[4/3] overflow-hidden bg-surface">
                <img
                  src={still.image}
                  alt={still.title}
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <h4 className="mt-4 font-serif text-xl font-medium">
                {still.title}
              </h4>
              <p className="mt-1 text-xs text-muted-foreground">
                {still.caption}
              </p>
            </div>
          ))}
        </div>
      </EditorialReveal>
    </section>
  );
}
