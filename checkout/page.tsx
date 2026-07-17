"use client";

import PortalTopBar from "@/components/shared/PortalTopBar";
import FadeIn from "@/components/shared/FadeIn";
import OrderSummary from "@/components/checkout/OrderSummary";
import FulfillmentToggle from "@/components/checkout/FulfillmentToggle";
import PaymentMethodSelector from "@/components/checkout/PaymentMethodSelector";
import { useCartStore } from "@/lib/store/cartStore";

// 3.4 Checkout & Payment Portal
export default function CheckoutPage() {
  const { items, fulfillmentType, setFulfillmentType } = useCartStore();

  return (
    <div className="min-h-screen bg-cream">
      <PortalTopBar role="consumer" />
      <main className="max-w-xl mx-auto px-6 py-10">
        <FadeIn>
          <h1 className="font-display text-2xl mb-6">Checkout</h1>
          <div className="bg-white rounded-card border border-ink/10 p-6 space-y-6">
            <OrderSummary items={items} />
            <FulfillmentToggle value={fulfillmentType} onChange={setFulfillmentType} />
            <PaymentMethodSelector />
          </div>
        </FadeIn>
      </main>
    </div>
  );
}
