"use client";

import Link from "next/link";
import PortalTopBar from "@/components/shared/PortalTopBar";
import FadeIn from "@/components/shared/FadeIn";
import StatusStepper from "@/components/order-tracking/StatusStepper";
import { useOrderStatus } from "@/lib/api/orderApi";

// 3.5 Order Activation Screen
export default function OrderTrackingPage({ params }: { params: { orderId: string } }) {
  const { data: order, isLoading } = useOrderStatus(params.orderId);

  return (
    <div className="min-h-screen bg-cream">
      <PortalTopBar role="consumer" />
      <main className="max-w-xl mx-auto px-6 py-10">
        {isLoading || !order ? (
          <p className="text-ink/60">Loading order…</p>
        ) : (
          <FadeIn>
            <h1 className="font-display text-2xl mb-1">Order #{order.id}</h1>
            <p className="text-ink/60 mb-6">
              {order.fulfillmentType === "SELF_PICKUP" ? "Self-pickup" : "Delivery"}
            </p>

            <div className="bg-white rounded-card border border-ink/10 p-6">
              <StatusStepper status={order.status} fulfillmentType={order.fulfillmentType} />
            </div>

            {order.fulfillmentType === "DELIVERY" && (
              <Link
                href={`/orders/${order.id}/track`}
                className="inline-block mt-4 text-primary text-sm font-medium"
              >
                View live map →
              </Link>
            )}
          </FadeIn>
        )}
      </main>
    </div>
  );
}
