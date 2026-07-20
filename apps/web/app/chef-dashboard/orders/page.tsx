"use client";

import Link from "next/link";
import PortalTopBar from "@/components/shared/PortalTopBar";
import PortalNav from "@/components/shared/PortalNav";
import FadeIn from "@/components/shared/FadeIn";
import { useChefOrders } from "@/lib/api/orderApi";

// 4.4 Active Order & Kitchen Queue
// Row Level Security (supabase/migrations/0002_rls_policies.sql) restricts
// this query to only the signed-in chef's own orders — no client-side
// chef_id filter needed.
export default function ActiveOrdersPage() {
  const { data: orders, isLoading, error } = useChefOrders();

  const statusColor: Record<string, string> = {
    PLACED: "bg-ink/10 text-ink/60",
    CONFIRMED: "bg-ink/10 text-ink/60",
    PREPARING: "bg-mustard/20 text-mustard",
    READY: "bg-secondary/15 text-secondary",
    OUT_FOR_DELIVERY: "bg-secondary/15 text-secondary",
  };

  return (
    <div className="min-h-screen bg-cream">
      <PortalTopBar role="chef" />
      <div className="flex flex-col md:flex-row px-6 md:px-12 py-8 gap-8">
        <PortalNav role="chef" />
        <main className="flex-1 max-w-2xl">
          <FadeIn>
            <h1 className="font-display text-2xl mb-6">Active orders</h1>

            {isLoading && <p className="text-ink/60 text-sm">Loading orders…</p>}
            {error && <p className="text-primary text-sm">Couldn't load orders.</p>}
            {!isLoading && orders?.length === 0 && (
              <p className="text-ink/60 text-sm">No active orders right now.</p>
            )}

            <div className="bg-white rounded-card border border-ink/10 divide-y divide-ink/10">
              {orders?.map((o) => (
                <Link
                  key={o.id}
                  href={`/chef-dashboard/orders/${o.id}`}
                  className="flex items-center justify-between px-5 py-4 hover:bg-ink/[0.02] transition-colors"
                >
                  <div>
                    <p className="font-medium">Order #{o.id}</p>
                    <p className="text-xs text-ink/50">
                      {o.fulfillmentType === "SELF_PICKUP" ? "Self-pickup" : "Delivery"}
                    </p>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-control ${statusColor[o.status] ?? ""}`}>
                    {o.status}
                  </span>
                </Link>
              ))}
            </div>
          </FadeIn>
        </main>
      </div>
    </div>
  );
}
