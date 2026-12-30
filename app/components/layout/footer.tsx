import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { ATELIER_BANK_DETAILS } from "@/app/data/atelier-data";
import { buildWhatsAppUrl } from "@/app/lib/utils";

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    "Hello Vick Jacobs Atelier, I would like to inquire about a bespoke commission."
  );

  return (
    <footer className="border-t border-border bg-charcoal text-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <img
            src="/logo-no-bg.png"
            alt="Vick Jacobs Bespoke Atelier"
            className="h-16 w-auto object-contain"
          />
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.28em] text-gold">
            Bespoke Menswear Atelier · Amassoma
          </p>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-background/70">
            Hand-cut Nigerian Senator wear, executive full-canvas suiting, and
            relaxed luxury garments tailored with architectural precision in the
            heart of Bayelsa State.
          </p>
        </div>

        <div className="lg:col-span-3">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
            Navigation
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-background/80">
            <li>
              <Link href="/lookbook" className="hover:text-gold transition-colors">
                Editorial Lookbook
              </Link>
            </li>
            <li>
              <Link href="/bespoke" className="hover:text-gold transition-colors">
                Bespoke Order &amp; Measurements
              </Link>
            </li>
            <li>
              <Link
                href="/consultation"
                className="hover:text-gold transition-colors"
              >
                Book a Fitting
              </Link>
            </li>
            <li>
              <Link href="/shop" className="hover:text-gold transition-colors">
                Ready-to-Wear Shop
              </Link>
            </li>
            <li>
              <Link href="/studio" className="hover:text-gold transition-colors">
                Studio &amp; Behind the Scenes
              </Link>
            </li>
            <li>
              <Link href="/admin" className="hover:text-gold transition-colors">
                Atelier Admin Portal
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
            Amassoma Flagship
          </p>
          <div className="mt-4 space-y-3 text-sm text-background/80">
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{ATELIER_BANK_DETAILS.atelierAddress}</span>
            </p>
            <p className="text-xs text-background/60">
              {ATELIER_BANK_DETAILS.hours}
            </p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-gold/40 px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-gold transition-colors hover:bg-gold hover:text-charcoal"
            >
              <Phone className="h-3.5 w-3.5" />
              WhatsApp Concierge
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-background/50 sm:flex-row lg:px-10">
          <span>
            &copy; {new Date().getFullYear()} Vick Jacobs Bespoke Atelier. All
            rights reserved.
          </span>
          <span className="font-mono text-[11px]">
            Amassoma, Bayelsa State · Nigeria
          </span>
        </div>
      </div>
    </footer>
  );
}
