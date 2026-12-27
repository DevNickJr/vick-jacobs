"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/app/lib/utils";
import { useCart } from "@/app/providers/cart-provider";

const NAV_LINKS = [
  { href: "/", label: "Atelier" },
  { href: "/lookbook", label: "Lookbook" },
  { href: "/bespoke", label: "Bespoke" },
  { href: "/consultation", label: "Consultation" },
  { href: "/shop", label: "Ready-to-Wear" },
  { href: "/studio", label: "Studio" },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalItems, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          href="/"
          className="flex flex-col leading-none group"
          aria-label="Vick Jacobs Atelier Home"
        >
          <span className="font-serif text-2xl font-semibold tracking-[0.14em] text-foreground">
            VICK JACOBS
          </span>
          <span className="mt-1 text-[9px] font-mono uppercase tracking-[0.34em] text-brown">
            Amassoma · Bespoke
          </span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-[11px] font-medium uppercase tracking-[0.2em] transition-colors",
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-gold"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openCart}
            className="relative flex items-center gap-2 border border-border bg-surface/60 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-foreground transition-colors hover:border-charcoal cursor-pointer"
            aria-label="Open shopping bag"
          >
            <ShoppingBag className="h-4 w-4 text-brown" />
            <span className="hidden sm:inline">Bag</span>
            <span className="font-mono text-[11px] text-gold">
              ({totalItems})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center border border-border md:hidden cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border bg-background md:hidden"
          >
            <nav className="flex flex-col space-y-1 px-6 py-5">
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "py-2.5 text-xs uppercase tracking-[0.2em]",
                      active
                        ? "font-semibold text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {link.label === 'Studio' ? 'Studio & Behind the Scenes' : link.label}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
