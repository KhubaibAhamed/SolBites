"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/lib/store/cartStore";
import { useCreateOrder } from "@/lib/api/orderApi";

const METHODS = ["Card (Stripe)"] as const;

// Delivery fee estimate — the original Java order-service design computed
// this from chef-to-user distance (base + per-km). That distance
// calculation hasn't been ported over to this Supabase-backed flow yet,
// so this is a flat placeholder until it is.
const FLAT_DELIVERY_FEE = 49;

export default function PaymentMethodSelector() {
  const router = useRouter();
  const { items, fulfillmentType, clear } = useCartStore();
  const createOrder = useCreateOrder();
  const [method] = useState<(typeof METHODS)[number]>("Card (Stripe)");
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const pay = async () => {
    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    setError(null);
    setIsProcessing(true);

    try {
      const chefId = items[0].chefId;
      const deliveryFee = fulfillmentType === "DELIVERY" ? FLAT_DELIVERY_FEE : 0;

      const orderId = await createOrder.mutateAsync({
        chefId,
        items,
        fulfillmentType,
        deliveryFee,
      });

      // Order exists now (status PLACED) regardless of what happens next —
      // attempt to start a real Stripe payment on top of it.
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId }),
      });
      const data = await res.json();

      clear();

      if (res.ok && data.url) {
        window.location.href = data.url; // Stripe-hosted checkout page
        return;
      }

      // Stripe isn't configured yet (placeholder keys) — this is expected
      // until real keys are added. The order itself was still created
      // successfully, so send them to tracking rather than blocking them.
      if (data.error === "not_configured") {
        router.push(`/orders/${orderId}?payment=pending`);
        return;
      }

      setError(data.message || "Payment failed — please try again.");
      setIsProcessing(false);
    } catch (err: any) {
      setError(err.message || "Something went wrong placing your order.");
      setIsProcessing(false);
    }
  };

  return (
    <section>
      <h2 className="font-display text-lg mb-3">Payment method</h2>
      <div className="flex gap-2 mb-2">
        {METHODS.map((m) => (
          <span
            key={m}
            className="rounded-control px-4 py-2 text-sm border border-primary bg-primary/5 font-medium"
          >
            {m}
          </span>
        ))}
      </div>
      <p className="text-xs text-ink/50 mb-4">
        Stripe test mode — no real charge will occur until real API keys are configured.
      </p>

      {error && <p className="text-sm text-primary mb-3">{error}</p>}

      <button
        onClick={pay}
        disabled={isProcessing}
        className="w-full rounded-control bg-primary text-cream py-3 font-medium hover:opacity-90 transition-opacity disabled:opacity-60"
      >
        {isProcessing ? "Placing order…" : "Pay & place order"}
      </button>
    </section>
  );
}
