"use client";

import { useState } from "react";
import PortalTopBar from "@/components/shared/PortalTopBar";
import PortalNav from "@/components/shared/PortalNav";
import FadeIn from "@/components/shared/FadeIn";
import { useOrderStatus } from "@/lib/api/orderApi";

export default function ChefOrderDetailPage({ params }: { params: { orderId: string } }) {
  const { data: order, isLoading } = useOrderStatus(params.orderId);
  const [quote, setQuote] = useState("");

  return (
    <div className="min-h-screen bg-cream">
      <PortalTopBar role="chef" />
      <div className="flex flex-col md:flex-row px-6 md:px-12 py-8 gap-8">
        <PortalNav role="chef" />
        <main className="flex-1 max-w-lg">
          {isLoading || !order ? (
            <p className="text-ink/60">Loading order…</p>
          ) : (
            <FadeIn>
              <h1 className="font-display text-2xl mb-6">Order #{order.id}</h1>
              <div className="bg-white rounded-card border border-ink/10 p-6 space-y-4">
                <p className="text-sm text-ink/60">Custom request — quote a price</p>
                <input
                  placeholder="e.g. ₹250"
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  className="w-full rounded-control border border-ink/15 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <div className="flex gap-2">
                  <button className="flex-1 rounded-control bg-primary text-cream py-2.5 text-sm font-medium">
                    Accept
                  </button>
                  <button className="flex-1 rounded-control bg-ink/5 py-2.5 text-sm">
                    Reject
                  </button>
                </div>
              </div>
            </FadeIn>
          )}
        </main>
      </div>
    </div>
  );
}
