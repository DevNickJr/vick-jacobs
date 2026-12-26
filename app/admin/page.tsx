"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useAdminOverview } from "@/app/hooks/use-admin";
import { formatNaira } from "@/app/lib/utils";
import { Badge } from "@/app/components/ui/badge";

export default function AdminOverviewPage() {
  const { data: overview, isLoading } = useAdminOverview(true);

  const cards = [
    {
      label: "RTW Revenue",
      value: formatNaira(overview?.stats.totalRtwRevenueNgn || 0),
      href: "/admin/orders",
    },
    {
      label: "Bespoke Commissions",
      value: isLoading ? "..." : String(overview?.stats.bespokeCount ?? 0),
      href: "/admin/bespoke",
    },
    {
      label: "RTW Orders",
      value: isLoading ? "..." : String(overview?.stats.rtwOrderCount ?? 0),
      href: "/admin/orders",
    },
    {
      label: "Scheduled Fittings",
      value: isLoading ? "..." : String(overview?.stats.consultationCount ?? 0),
      href: "/admin/consultations",
    },
    {
      label: "Lookbook Plates",
      value: isLoading ? "..." : String(overview?.stats.lookbookCount ?? 0),
      href: "/admin/lookbook",
    },
    {
      label: "Shop Pieces",
      value: isLoading ? "..." : String(overview?.stats.productCount ?? 0),
      href: "/admin/shop",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="border-b border-border pb-6">
        <Badge variant="gold">Overview</Badge>
        <h1 className="mt-2 font-serif text-4xl font-medium">
          Atelier Operations
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Monitor bespoke commissions, Ready-to-Wear bank transfers, fitting
          appointments, and media uploads.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="group border border-border bg-surface-elevated p-6 transition-colors hover:border-charcoal"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {card.label}
            </p>
            <p className="mt-2 font-serif text-3xl font-medium">
              {card.value}
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-brown group-hover:text-foreground">
              Manage <ArrowRight className="h-3 w-3" />
            </span>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="border border-border bg-surface p-6 space-y-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brown">
            Latest Bespoke Commissions
          </p>
          {!overview?.bespokeOrders.length ? (
            <p className="text-xs text-muted-foreground">
              No bespoke commissions recorded yet.
            </p>
          ) : (
            <ul className="divide-y divide-border text-sm">
              {overview.bespokeOrders.slice(0, 4).map((o) => (
                <li key={o.id} className="py-2.5 flex justify-between gap-4">
                  <span>
                    <strong className="font-medium">{o.fullName}</strong> —{" "}
                    {o.styleType}
                  </span>
                  <span className="font-mono text-[11px] text-gold">
                    {o.orderCode}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border border-border bg-surface p-6 space-y-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brown">
            Upcoming Consultations
          </p>
          {!overview?.consultations.length ? (
            <p className="text-xs text-muted-foreground">
              No consultations booked yet.
            </p>
          ) : (
            <ul className="divide-y divide-border text-sm">
              {overview.consultations.slice(0, 4).map((c) => (
                <li key={c.id} className="py-2.5 flex justify-between gap-4">
                  <span>
                    <strong className="font-medium">{c.fullName}</strong> —{" "}
                    {c.mode}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {c.date}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
