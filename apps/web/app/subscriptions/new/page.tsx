"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import PortalTopBar from "@/components/shared/PortalTopBar";
import FadeIn from "@/components/shared/FadeIn";
import { useMealPlans, useCreateSubscription } from "@/lib/api/subscriptionApi";
import { useUserStore } from "@/lib/store/userStore";

// 3.3 Subscription Configurator — subscribes to one of a chef's real
// meal_plans rows. (The richer multi-step wizard at /subscriptions/configure
// is a separate, still-mocked flow — see apps/web/README.md for why the two
// haven't been merged yet.)
export default function NewSubscriptionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const chefId = searchParams.get("chefId") ?? "";
  const user = useUserStore((s) => s.user);

  const { data: plans, isLoading } = useMealPlans(chefId);
  const createSubscription = useCreateSubscription();

  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const [startDate, setStartDate] = useState("");
  const [error, setError] = useState<string | null>(null);

  const confirm = async () => {
    if (!user || !selectedPlanId || !startDate) {
      setError("Pick a plan and a start date first.");
      return;
    }
    setError(null);
    try {
      await createSubscription.mutateAsync({
        userId: user.userId,
        planId: selectedPlanId,
        fulfillmentType: "SELF_PICKUP",
        startDate,
      });
      router.push("/consumer/dashboard");
    } catch (err: any) {
      setError(err.message || "Couldn't create the subscription.");
    }
  };

  return (
    <div className="min-h-screen bg-cream">
      <PortalTopBar role="consumer" />
      <main className="max-w-xl mx-auto px-6 py-10">
        <FadeIn>
          <h1 className="font-display text-2xl mb-6">Set up a subscription</h1>
          <div className="bg-white rounded-card border border-ink/10 p-6">
            {isLoading && <p className="text-ink/60 text-sm">Loading plans…</p>}
            {!isLoading && plans?.length === 0 && (
              <p className="text-ink/60 text-sm">This chef hasn't published any plans yet.</p>
            )}

            <div className="space-y-3 mb-6">
              {plans?.map((plan) => (
                <button
                  key={plan.id}
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`w-full text-left rounded-control border-2 p-4 transition-colors ${
                    selectedPlanId === plan.id ? "border-primary bg-primary/5" : "border-ink/10"
                  }`}
                >
                  <p className="font-medium">{plan.name}</p>
                  <p className="text-sm text-ink/60">
                    {plan.mealType} · {plan.billingCycle.toLowerCase()} · ₹{plan.price}
                    {plan.mealsPerWeek ? ` · ${plan.mealsPerWeek} meals/week` : ""}
                  </p>
                </button>
              ))}
            </div>

            <label className="block text-sm mb-1 text-ink/70">Start date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full rounded-control border border-ink/15 px-3 py-2 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-primary"
            />

            {error && <p className="text-sm text-primary mb-3">{error}</p>}

            <button
              onClick={confirm}
              disabled={createSubscription.isPending}
              className="w-full rounded-control bg-primary text-cream py-3 font-medium hover:opacity-90 transition-opacity disabled:opacity-60"
            >
              {createSubscription.isPending ? "Setting up…" : "Confirm subscription"}
            </button>
          </div>
        </FadeIn>
      </main>
    </div>
  );
}
