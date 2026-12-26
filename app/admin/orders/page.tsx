"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useAdminOverview } from "@/app/hooks/use-admin";
import { adminService } from "@/app/services/admin.service";
import { formatNaira } from "@/app/lib/utils";
import { Badge } from "@/app/components/ui/badge";

export default function AdminOrdersPage() {
  const qc = useQueryClient();
  const { data: overview, isLoading } = useAdminOverview(true);

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-6">
        <Badge variant="gold">Bank Transfers &amp; Dispatch</Badge>
        <h1 className="mt-2 font-serif text-4xl font-medium">
          Ready-to-Wear Orders
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Verify bank transfer references and update fulfillment statuses.
        </p>
      </div>

      {isLoading ? (
        <p className="font-mono text-xs text-muted-foreground">
          Loading RTW orders...
        </p>
      ) : !overview?.rtwOrders.length ? (
        <div className="border border-border bg-surface p-8 text-sm text-muted-foreground">
          No Ready-to-Wear orders logged in MongoDB yet.
        </div>
      ) : (
        <div className="space-y-4">
          {overview.rtwOrders.map((order) => (
            <div
              key={order.id}
              className="flex flex-wrap items-center justify-between gap-4 border border-border bg-surface-elevated p-6"
            >
              <div>
                <p className="font-mono text-xs text-gold">
                  {order.orderNumber} · Ref: {order.paymentReference}
                </p>
                <h2 className="mt-1 font-serif text-2xl">
                  {order.customerName} — {formatNaira(order.totalNgn)}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {order.phone} · {order.state} ·{" "}
                  {order.items
                    .map((i) => `${i.name} (${i.size} ×${i.quantity})`)
                    .join(", ")}
                </p>
              </div>
              <select
                value={order.status}
                onChange={async (e) => {
                  await adminService.updateOrderStatus(
                    order.id,
                    "rtw",
                    e.target.value
                  );
                  qc.invalidateQueries({ queryKey: ["admin-overview"] });
                }}
                className="border border-border bg-surface px-3 py-2 font-mono text-xs"
              >
                <option value="Awaiting Transfer Confirmation">
                  Awaiting Transfer Confirmation
                </option>
                <option value="Payment Confirmed">Payment Confirmed</option>
                <option value="Dispatched">Dispatched</option>
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
