"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useAdminOverview } from "@/app/hooks/use-admin";
import { adminService } from "@/app/services/admin.service";
import { Badge } from "@/app/components/ui/badge";

export default function AdminConsultationsPage() {
  const qc = useQueryClient();
  const { data: overview, isLoading } = useAdminOverview(true);

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-6">
        <Badge variant="gold">Fittings Calendar</Badge>
        <h1 className="mt-2 font-serif text-4xl font-medium">
          Consultations
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage in-person Amassoma showroom fittings and virtual video
          consultations.
        </p>
      </div>

      {isLoading ? (
        <p className="font-mono text-xs text-muted-foreground">
          Loading consultations...
        </p>
      ) : !overview?.consultations.length ? (
        <div className="border border-border bg-surface p-8 text-sm text-muted-foreground">
          No consultations booked in MongoDB yet.
        </div>
      ) : (
        <div className="space-y-4">
          {overview.consultations.map((c) => (
            <div
              key={c.id}
              className="flex flex-wrap items-center justify-between gap-4 border border-border bg-surface-elevated p-6"
            >
              <div>
                <p className="font-mono text-xs text-gold">
                  {c.bookingRef} · {c.date} @ {c.timeSlot}
                </p>
                <h2 className="mt-1 font-serif text-2xl">
                  {c.fullName} — {c.mode}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {c.phone} · {c.serviceInterest}
                </p>
              </div>
              <select
                value={c.status}
                onChange={async (e) => {
                  await adminService.updateConsultationStatus(
                    c.id,
                    e.target.value
                  );
                  qc.invalidateQueries({ queryKey: ["admin-overview"] });
                }}
                className="border border-border bg-surface px-3 py-2 font-mono text-xs"
              >
                <option value="Confirmed">Confirmed</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
