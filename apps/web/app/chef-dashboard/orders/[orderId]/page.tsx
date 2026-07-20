"use client";

import PortalTopBar from "@/components/shared/PortalTopBar";
import PortalNav from "@/components/shared/PortalNav";
import FadeIn from "@/components/shared/FadeIn";
import { useOrderStatus, useUpdateOrderStatus } from "@/lib/api/orderApi";
import type { OrderStatus } from "@/lib/types/database.types";

const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  PLACED: "CONFIRMED",
  CONFIRMED: "PREPARING",
  PREPARING: "READY",
  READY: "OUT_FOR_DELIVERY",
  OUT_FOR_DELIVERY: "COMPLETED",
};

export default function ChefOrderDetailPage({ params }: { params: { orderId: string } }) {
  const { data: order, isLoading } = useOrderStatus(params.orderId);
  const updateStatus = useUpdateOrderStatus();

  const nextStatus = order ? NEXT_STATUS[order.status] : undefined;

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
                <div className="flex justify-between text-sm">
                  <span className="text-ink/60">Status</span>
                  <span className="font-medium">{order.status.replace(/_/g, " ")}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ink/60">Fulfillment</span>
                  <span className="font-medium">
                    {order.fulfillmentType === "SELF_PICKUP" ? "Self-pickup" : "Delivery"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ink/60">Total</span>
                  <span className="font-medium">₹{(order.subtotal + order.deliveryFee).toFixed(2)}</span>
                </div>

                {nextStatus ? (
                  <button
                    onClick={() => updateStatus.mutate({ orderId: order.id, status: nextStatus })}
                    disabled={updateStatus.isPending}
                    className="w-full rounded-control bg-primary text-cream py-2.5 text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-60"
                  >
                    {updateStatus.isPending ? "Updating…" : `Mark as ${nextStatus.replace(/_/g, " ")}`}
                  </button>
                ) : (
                  <p className="text-sm text-ink/50">This order is complete.</p>
                )}

                {order.status !== "CANCELLED" && order.status !== "COMPLETED" && (
                  <button
                    onClick={() => updateStatus.mutate({ orderId: order.id, status: "CANCELLED" })}
                    disabled={updateStatus.isPending}
                    className="w-full rounded-control bg-ink/5 py-2.5 text-sm disabled:opacity-60"
                  >
                    Cancel order
                  </button>
                )}
              </div>
            </FadeIn>
          )}
        </main>
      </div>
    </div>
  );
}
