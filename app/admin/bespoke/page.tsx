"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useAdminOverview } from "@/app/hooks/use-admin";
import { adminService } from "@/app/services/admin.service";
import { Badge } from "@/app/components/ui/badge";

export default function AdminBespokePage() {
  const qc = useQueryClient();
  const { data: overview, isLoading } = useAdminOverview(true);

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-6">
        <Badge variant="gold">Tailoring Queue</Badge>
        <h1 className="mt-2 font-serif text-4xl font-medium">
          Bespoke Commissions
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review client measurements, fabric selections, and update tailoring
          progress.
        </p>
      </div>

      {isLoading ? (
        <p className="font-mono text-xs text-muted-foreground">
          Loading bespoke commissions...
        </p>
      ) : !overview?.bespokeOrders.length ? (
        <div className="border border-border bg-surface p-8 text-sm text-muted-foreground">
          No bespoke commissions logged in MongoDB yet.
        </div>
      ) : (
        <div className="space-y-4">
          {overview.bespokeOrders.map((order) => (
            <div
              key={order.id}
              className="space-y-4 border border-border bg-surface-elevated p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-gold">
                    {order.orderCode} · {order.city}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl">
                    {order.fullName} — {order.styleType}
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {order.phone} · Fabric: {order.fabricPreference}
                  </p>
                </div>
                <select
                  value={order.status}
                  onChange={async (e) => {
                    await adminService.updateOrderStatus(
                      order.id,
                      "bespoke",
                      e.target.value
                    );
                    qc.invalidateQueries({ queryKey: ["admin-overview"] });
                  }}
                  className="border border-border bg-surface px-3 py-2 font-mono text-xs"
                >
                  <option value="Received — Pending Atelier Review">
                    Received — Pending Atelier Review
                  </option>
                  <option value="Pattern Drafted">Pattern Drafted</option>
                  <option value="Basted Fitting">Basted Fitting</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div className="flex flex-wrap gap-2.5 border-t border-border pt-3 font-mono text-[11px] text-muted-foreground">
                {Object.entries(order.measurements || {}).map(
                  ([k, v]) =>
                    v && (
                      <span
                        key={k}
                        className="border border-border bg-surface px-2.5 py-1"
                      >
                        {k}:{" "}
                        <strong className="text-foreground">
                          {v}
                          {order.unit}
                        </strong>
                      </span>
                    )
                )}
              </div>

              {order.notes && (
                <p className="border-t border-border pt-3 text-xs text-muted-foreground">
                  <strong className="text-foreground">Notes:</strong>{" "}
                  {order.notes}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
