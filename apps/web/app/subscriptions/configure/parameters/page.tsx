"use client";

import { useRouter } from "next/navigation";
import WizardTopBar from "@/components/subscription-wizard/WizardTopBar";
import FadeIn from "@/components/shared/FadeIn";
import StepIndicator from "@/components/subscription-wizard/StepIndicator";
import SolAiSuggestion from "@/components/subscription-wizard/SolAiSuggestion";
import SectionIcon from "@/components/subscription-wizard/SectionIcon";
import {
  useSubscriptionWizardStore,
  type DeliveryModel,
  type MealType,
} from "@/lib/store/subscriptionWizardStore";

const DAY_LABELS = ["1 Day", "2 Days", "3 Days", "4 Days", "5 Days", "6 Days", "7 Days"];
const MEAL_TYPES: { value: MealType; label: string }[] = [
  { value: "breakfast", label: "Breakfast" },
  { value: "lunch", label: "Lunch" },
  { value: "dinner", label: "Dinner" },
];

// 3.3a Subscription Wizard — Step 1: Parameters
export default function SubscriptionParametersPage() {
  const router = useRouter();
  const {
    mealsPerWeek,
    setMealsPerWeek,
    mealType,
    setMealType,
    deliveryModel,
    setDeliveryModel,
  } = useSubscriptionWizardStore();

  return (
    <div className="min-h-screen bg-cream">
      <WizardTopBar />
      <main className="max-w-2xl mx-auto px-6 py-10">
        <FadeIn>
          <StepIndicator current={1} />

          <div className="space-y-6">
            <section className="bg-white rounded-card border border-ink/10 p-6">
              <h2 className="font-dmsans font-bold text-lg text-ink mb-6 flex items-center gap-3">
                <SectionIcon variant="calendar" />
                Meals Per Week
              </h2>
              <input
                type="range"
                min={1}
                max={7}
                step={1}
                value={mealsPerWeek}
                onChange={(e) => setMealsPerWeek(Number(e.target.value))}
                className="w-full accent-primary"
                aria-label="Meals per week"
              />
              <div className="flex justify-between mt-3 text-xs text-ink/60">
                {DAY_LABELS.map((label, idx) => (
                  <span
                    key={label}
                    className={
                      idx + 1 === mealsPerWeek ? "text-primary font-semibold" : ""
                    }
                  >
                    {label}
                  </span>
                ))}
              </div>
            </section>

            <section className="bg-white rounded-card border border-ink/10 p-6">
              <h2 className="font-dmsans font-bold text-lg text-ink mb-6 flex items-center gap-3">
                <SectionIcon variant="utensils" />
                Meal Type
              </h2>
              <div className="flex gap-3">
                {MEAL_TYPES.map(({ value, label }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setMealType(value)}
                    className={`flex-1 rounded-full border py-2.5 text-sm font-medium transition-colors ${
                      mealType === value
                        ? "bg-primary text-white border-primary"
                        : "border-ink/15 text-ink hover:border-primary/50"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </section>

            <section className="bg-white rounded-card border border-ink/10 p-6">
              <h2 className="font-dmsans font-bold text-lg text-ink mb-6 flex items-center gap-3">
                <SectionIcon variant="truck" />
                Delivery Model
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <DeliveryOption
                  value="hyperlocal"
                  selected={deliveryModel === "hyperlocal"}
                  onSelect={() => setDeliveryModel("hyperlocal")}
                  title="Hyper-local Delivery"
                  description="Hot meals delivered straight from the nearest neighborhood kitchen to your door."
                />
                <DeliveryOption
                  value="self-pickup"
                  selected={deliveryModel === "self-pickup"}
                  onSelect={() => setDeliveryModel("self-pickup")}
                  title="Self-Pickup"
                  description="Meet your chef! Collect your meals from a kitchen only 5-10 mins away."
                />
              </div>
            </section>

            <SolAiSuggestion>
              Based on your neighborhood, <strong>7-Day Dinner</strong> with{" "}
              <strong>Hyper-local Delivery</strong> is our most sustainable and popular
              choice for busy professionals.
            </SolAiSuggestion>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => router.push("/subscriptions/configure/diet")}
                className="rounded-control bg-primary text-white px-6 py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Continue to Diet →
              </button>
            </div>
          </div>
        </FadeIn>
      </main>
    </div>
  );
}

function DeliveryOption({
  selected,
  onSelect,
  title,
  description,
}: {
  value: DeliveryModel;
  selected: boolean;
  onSelect: () => void;
  title: string;
  description: string;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`text-left rounded-card border-2 p-5 transition-colors ${
        selected ? "border-primary bg-primary/5" : "border-ink/10 hover:border-primary/40"
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-semibold text-ink">{title}</span>
        {selected && (
          <span className="w-5 h-5 rounded-full bg-primary text-white text-xs flex items-center justify-center">
            ✓
          </span>
        )}
      </div>
      <p className="text-xs text-ink/60 leading-relaxed">{description}</p>
    </button>
  );
}
