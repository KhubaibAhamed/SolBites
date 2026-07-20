"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import WizardTopBar from "@/components/subscription-wizard/WizardTopBar";
import FadeIn from "@/components/shared/FadeIn";
import PriceTag from "@/components/shared/PriceTag";
import StepIndicator from "@/components/subscription-wizard/StepIndicator";
import { MOCK_CHEFS } from "@/components/subscription-wizard/mockChefs";
import SectionIcon from "@/components/subscription-wizard/SectionIcon";
import { useSubscriptionWizardStore } from "@/lib/store/subscriptionWizardStore";

const PRICE_PER_MEAL = 90;
const DELIVERY_FEE = 45;
const GINGER_HONEY_ZEST_PRICE = 35;

// 3.3e Subscription Wizard — Step 5: Summary & Checkout
export default function SubscriptionCheckoutPage() {
  const router = useRouter();
  const {
    mealsPerWeek,
    mealType,
    deliveryModel,
    selectedChefId,
    addGingerHoneyZest,
    setAddGingerHoneyZest,
    paymentMethod,
    setPaymentMethod,
  } = useSubscriptionWizardStore();

  const [confirmed, setConfirmed] = useState(false);
  const chef = MOCK_CHEFS.find((c) => c.id === selectedChefId) ?? MOCK_CHEFS[0];

  const basePlan = mealsPerWeek * PRICE_PER_MEAL;
  const deliveryFee = deliveryModel === "hyperlocal" ? DELIVERY_FEE : 0;
  const addOnFee = addGingerHoneyZest ? GINGER_HONEY_ZEST_PRICE : 0;
  const totalWeekly = useMemo(
    () => basePlan + deliveryFee + addOnFee,
    [basePlan, deliveryFee, addOnFee]
  );

  const mealTypeLabel = mealType.charAt(0).toUpperCase() + mealType.slice(1) + "s";
  const deliveryLabel =
    deliveryModel === "hyperlocal" ? "Hyper-local Delivery" : "Self-Pickup";

  return (
    <div className="min-h-screen bg-cream">
      <WizardTopBar />
      <main className="max-w-4xl mx-auto px-6 py-10 pb-32">
        <FadeIn>
          <StepIndicator current={5} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <section className="bg-white rounded-card border border-ink/10 p-6">
              <h2 className="font-dmsans font-bold text-lg text-ink mb-5 flex items-center gap-3">
                <SectionIcon variant="clipboard" />
                Plan Summary
              </h2>

              <ul className="space-y-4 mb-5">
                <SummaryItem
                  icon="utensils"
                  title={`${mealsPerWeek} ${mealTypeLabel} per week`}
                  description="Balanced nutritional meals curated for energy."
                />
                <SummaryItem
                  icon="truck"
                  title={deliveryLabel}
                  description={
                    deliveryModel === "hyperlocal"
                      ? "Arrives by 12:30 PM at your workspace."
                      : "Collect fresh from a kitchen 5-10 mins away."
                  }
                />
                <SummaryItem
                  icon="chef"
                  title={chef.name}
                  description={`Signature ${chef.specialty}.`}
                />
              </ul>

              <div className="border-t border-ink/10 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-ink/70">
                  <span>Base Plan</span>
                  <PriceTag fromPrice={basePlan} />
                </div>
                <div className="flex justify-between text-ink/70">
                  <span>Delivery Fee</span>
                  <PriceTag fromPrice={deliveryFee} />
                </div>
                {addGingerHoneyZest && (
                  <div className="flex justify-between text-ink/70">
                    <span>Ginger-Honey Zest add-on</span>
                    <PriceTag fromPrice={addOnFee} />
                  </div>
                )}
                <div className="flex justify-between font-semibold text-primary pt-2 border-t border-ink/10">
                  <span>Total Weekly</span>
                  <PriceTag fromPrice={totalWeekly} />
                </div>
              </div>
            </section>

            <div className="space-y-6">
              <section className="rounded-card border border-primary/15 bg-primary/5 p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-8 h-8 rounded-control bg-ink flex items-center justify-center text-mustard">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l1.8 5.6L19.5 9l-5.7 1.4L12 16l-1.8-5.6L4.5 9l5.7-1.4L12 2z" />
                    </svg>
                  </span>
                  <p className="font-dmsans font-bold text-sm text-primary uppercase tracking-wide">
                    Sol AI Insights
                  </p>
                </div>
                <p className="text-sm italic text-ink/70 leading-relaxed mb-4">
                  &ldquo;Based on your delivery choice, {chef.name} suggests adding his
                  signature &lsquo;Ginger-Honey Zest&rsquo; beverage to keep your afternoon
                  focus sharp.&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => setAddGingerHoneyZest(!addGingerHoneyZest)}
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  {addGingerHoneyZest
                    ? "✓ Added to plan"
                    : `Add for ₹${GINGER_HONEY_ZEST_PRICE}/week`}
                </button>
              </section>

              <section className="rounded-card bg-ink/5 p-6 text-center">
                <div className="rounded-card bg-gradient-to-br from-mustard/40 to-primary/30 h-40 flex items-center justify-center text-5xl mb-4">
                  🍛
                </div>
                <p className="text-sm text-ink/60 leading-relaxed">
                  Your meals will be prepared with fresh, locally sourced ingredients
                  every morning.
                </p>
              </section>
            </div>
          </div>

          <section className="bg-white rounded-card border border-ink/10 p-6 mb-8">
            <h2 className="font-dmsans font-bold text-lg text-ink mb-5 flex items-center gap-3">
              <SectionIcon variant="card" />
              Payment Method
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setPaymentMethod("saved-upi")}
                className={`text-left rounded-card border-2 p-5 transition-colors ${
                  paymentMethod === "saved-upi"
                    ? "border-primary bg-primary/5"
                    : "border-ink/10 hover:border-primary/40"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold text-ink">Saved UPI:</span>
                  {paymentMethod === "saved-upi" && (
                    <span className="w-5 h-5 rounded-full bg-primary text-white text-xs flex items-center justify-center">
                      ✓
                    </span>
                  )}
                </div>
                <p className="text-sm text-ink/70">trader_sol@oksbi</p>
                <p className="text-xs text-ink/40 mt-1">Primary Payment Method</p>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("new")}
                className={`rounded-card border-2 border-dashed p-5 flex items-center justify-center gap-2 text-sm font-medium transition-colors ${
                  paymentMethod === "new"
                    ? "border-primary text-primary bg-primary/5"
                    : "border-ink/15 text-ink/60 hover:border-primary/40"
                }`}
              >
                + Add New Method
              </button>
            </div>
          </section>
        </FadeIn>
      </main>

      <div className="fixed bottom-0 inset-x-0 bg-white border-t border-ink/10 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <p className="font-dmsans font-bold text-xl text-ink">
              <PriceTag fromPrice={totalWeekly} /> <span className="text-sm font-normal text-ink/50">/ week</span>
            </p>
            <p className="text-xs text-ink/50">Cancel or pause anytime</p>
          </div>
          <button
            type="button"
            disabled={confirmed}
            onClick={() => {
              setConfirmed(true);
              router.push("/consumer/dashboard");
            }}
            className="rounded-control bg-primary text-white px-6 py-3 text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {confirmed ? "Confirming…" : "Confirm Subscription →"}
          </button>
        </div>
      </div>
    </div>
  );
}

function SummaryItem({
  icon,
  title,
  description,
}: {
  icon: "utensils" | "truck" | "chef";
  title: string;
  description: string;
}) {
  return (
    <li className="flex gap-3">
      <SectionIcon variant={icon} />
      <div>
        <p className="text-sm font-semibold text-ink">{title}</p>
        <p className="text-xs text-ink/60 leading-relaxed">{description}</p>
      </div>
    </li>
  );
}
