"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  ArrowLeft,
  Calendar,
  Database,
  Flame,
  Image as ImageIcon,
  LayoutDashboard,
  Lock,
  LogOut,
  Scissors,
  ShoppingBag,
  ShoppingCart,
} from "lucide-react";
import {
  useAdminLogin,
  useAdminLogout,
  useAdminOverview,
  useAdminSession,
} from "@/app/hooks/use-admin";
import { cn } from "@/app/lib/utils";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";

const ADMIN_NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/bespoke", label: "Bespoke Commissions", icon: Scissors },
  { href: "/admin/orders", label: "RTW Orders", icon: ShoppingCart },
  { href: "/admin/consultations", label: "Consultations", icon: Calendar },
  { href: "/admin/lookbook", label: "Lookbook & Videos", icon: ImageIcon },
  { href: "/admin/shop", label: "Shop Inventory", icon: ShoppingBag },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { data: session, isLoading: sessionLoading } = useAdminSession();
  const isAuthenticated = Boolean(session?.authenticated);

  const login = useAdminLogin();
  const logout = useAdminLogout();
  const [password, setPassword] = useState("");
  const { data: overview } = useAdminOverview(isAuthenticated);

  if (sessionLoading) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-24 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
        Verifying Atelier Admin Session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-6 py-16">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            login.mutate(password);
          }}
          className="w-full space-y-6 border border-border bg-surface-elevated p-8"
        >
          <div className="space-y-2">
            <Badge variant="gold">Restricted Access</Badge>
            <h1 className="font-serif text-3xl font-medium">
              Vick Jacobs Admin
            </h1>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Manage Lookbook plates, Ready-to-Wear inventory, Bespoke
              commissions, and Amassoma fittings.
            </p>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="admin-password">Atelier Password</Label>
            <Input
              id="admin-password"
              type="password"
              required
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {login.isError && (
            <p className="text-xs text-red-700">{login.error.message}</p>
          )}

          <Button type="submit" className="w-full" disabled={login.isPending}>
            <Lock className="h-4 w-4" />
            {login.isPending ? "Signing In..." : "Enter Atelier Portal"}
          </Button>
          <p className="font-mono text-[10px] text-muted-foreground">
            Configured via <code className="text-foreground">ADMIN_PASSWORD</code>{" "}
            in <code className="text-foreground">.env.local</code> (default:{" "}
            <code className="text-foreground">vickjacobs-yenagoa</code>)
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-14">
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Admin Sidebar */}
        <aside className="space-y-6 lg:col-span-3">
          <div className="border border-border bg-charcoal p-6 text-background">
            <img
              src="/logo-no-bg.png"
              alt="Vick Jacobs Atelier"
              className="h-12 w-auto object-contain"
            />
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.24em] text-gold">
              Control Room
            </p>
            <div className="mt-4 space-y-2 border-t border-white/10 pt-4 font-mono text-[10px]">
              <p className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-background/70">
                  <Database className="h-3 w-3 text-gold" />
                  MongoDB
                </span>
                <span
                  className={
                    overview?.mongoConnected
                      ? "text-emerald-400"
                      : "text-amber-300"
                  }
                >
                  {overview?.mongoConnected
                    ? "Connected"
                    : overview?.mongoConfigured
                    ? "Error"
                    : "Unset"}
                </span>
              </p>
              <p className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-background/70">
                  <Flame className="h-3 w-3 text-gold" />
                  Firebase
                </span>
                <span
                  className={
                    overview?.firebaseConfigured
                      ? "text-emerald-400"
                      : "text-amber-300"
                  }
                >
                  {overview?.firebaseConfigured ? "Ready" : "Unset"}
                </span>
              </p>
            </div>
          </div>

          <nav className="flex flex-col border border-border bg-surface-elevated">
            {ADMIN_NAV.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 border-b border-border px-4 py-3.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors last:border-b-0",
                    active
                      ? "bg-charcoal text-background"
                      : "text-muted-foreground hover:bg-surface hover:text-foreground"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0",
                      active ? "text-gold" : "text-brown"
                    )}
                  />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex flex-col gap-2">
            <Link href="/">
              <Button variant="outline" size="sm" className="w-full justify-start">
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Storefront
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start text-muted-foreground hover:text-foreground"
              onClick={() => logout.mutate()}
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </Button>
          </div>
        </aside>

        {/* Sub-page Content */}
        <div className="lg:col-span-9">{children}</div>
      </div>
    </div>
  );
}
