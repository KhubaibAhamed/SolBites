"use client";

import { useState } from "react";
import PortalTopBar from "@/components/shared/PortalTopBar";
import FadeIn from "@/components/shared/FadeIn";
import PlanCard from "@/components/subscription/PlanCard";
import SubscriptionCalendar from "@/components/subscription/SubscriptionCalendar";

const PLANS = ["daily", "weekly", "monthly"] as const;
type Plan = (typeof PLANS)[number];

// 3.3 Subscription Configurator
export default function NewSubscriptionPage() {
  const [selectedPlan, setSelectedPlan] = useState<Plan>("weekly");

  return (
    <div className="min-h-screen bg-cream">
      <PortalTopBar role="consumer" />
      <main className="max-w-xl mx-auto px-6 py-10">
        <FadeIn>
          <h1 className="font-display text-2xl mb-6">Set up a subscription</h1>
          <div className="bg-white rounded-card border border-ink/10 p-6">
            <div className="grid grid-cols-3 gap-3 mb-6">
              {PLANS.map((plan) => (
                <PlanCard
                  key={plan}
                  plan={plan}
                  selected={plan === selectedPlan}
                  onSelect={() => setSelectedPlan(plan)}
                />
              ))}
            </div>
            <SubscriptionCalendar plan={selectedPlan} />
          </div>
        </FadeIn>
      </main>
    </div>
  );
}
