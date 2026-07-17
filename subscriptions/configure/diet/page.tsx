"use client";

import { useRouter } from "next/navigation";
import PortalTopBar from "@/components/shared/PortalTopBar";
import FadeIn from "@/components/shared/FadeIn";
import StepIndicator from "@/components/subscription-wizard/StepIndicator";
import SolAiSuggestion from "@/components/subscription-wizard/SolAiSuggestion";
import {
  useSubscriptionWizardStore,
  type PrimaryDiet,
} from "@/lib/store/subscriptionWizardStore";

const DIETS: { value: PrimaryDiet; label: string }[] = [
  { value: "vegetarian", label: "Vegetarian" },
  { value: "vegan", label: "Vegan" },
  { value: "eggetarian", label: "Eggetarian" },
  { value: "omnivore", label: "Omnivore" },
];

// 3.3b Subscription Wizard — Step 2: Dietary Profile
export default function SubscriptionDietPage() {
  const router = useRouter();
  const {
    primaryDiet,
    setPrimaryDiet,
    favoriteDish,
    setFavoriteDish,
    hasAllergies,
    setHasAllergies,
    allergies,
    setAllergies,
  } = useSubscriptionWizardStore();

  const dietLabel = DIETS.find((d) => d.value === primaryDiet)?.label ?? "Vegetarian";

  return (
    <div className="min-h-screen bg-cream">
      <PortalTopBar role="consumer" />
      <main className="max-w-2xl mx-auto px-6 py-10">
        <FadeIn>
          <StepIndicator current={2} />

          <div className="space-y-6">
            <section className="bg-white rounded-card border border-ink/10 p-6">
              <h2 className="font-display text-lg text-ink mb-6">Primary Diet</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {DIETS.map(({ value, label }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setPrimaryDiet(value)}
                    className={`flex flex-col items-center gap-2 rounded-card border-2 py-5 px-2 transition-colors ${
                      primaryDiet === value
                        ? "border-primary bg-primary/5"
                        : "border-ink/10 hover:border-primary/40"
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center ${
                        primaryDiet === value ? "bg-primary text-white" : "bg-ink/5 text-ink/60"
                      }`}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2C7 2 3 6 3 11c0 6 9 11 9 11s9-5 9-11c0-5-4-9-9-9z" />
                      </svg>
                    </span>
                    <span className="text-xs font-medium text-ink text-center">{label}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="bg-white rounded-card border border-ink/10 p-6">
              <h2 className="font-display text-lg text-ink mb-2">Culinary Baseline</h2>
              <label className="block text-xs font-medium text-ink/60 mb-2 mt-4">
                All-Time Favorite Dish
              </label>
              <input
                type="text"
                value={favoriteDish}
                onChange={(e) => setFavoriteDish(e.target.value)}
                placeholder="e.g. Masala Dosa"
                className="w-full rounded-control border border-ink/15 bg-ink/[0.03] px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:border-primary"
              />
              <p className="text-xs italic text-ink/50 mt-2">
                This helps our chefs understand your flavor profile.
              </p>
            </section>

            <section className="bg-white rounded-card border border-ink/10 p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-ink/5 flex items-center justify-center text-ink/60">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L1 21h22L12 2z" />
                    <path d="M12 9v5" />
                    <circle cx="12" cy="17" r="0.5" fill="currentColor" />
                  </svg>
                </span>
                <span className="text-sm font-medium text-ink">Allergies</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={hasAllergies}
                onClick={() => setHasAllergies(!hasAllergies)}
                className={`relative w-11 h-6 rounded-full transition-colors ${
                  hasAllergies ? "bg-primary" : "bg-ink/15"
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
                    hasAllergies ? "translate-x-5" : ""
                  }`}
                />
              </button>
            </section>

            {hasAllergies && (
              <section className="bg-white rounded-card border border-ink/10 p-6">
                <label className="block text-xs font-medium text-ink/60 mb-2">
                  List any allergies or exclusions
                </label>
                <textarea
                  value={allergies}
                  onChange={(e) => setAllergies(e.target.value)}
                  placeholder="e.g. peanuts, shellfish"
                  rows={3}
                  className="w-full rounded-control border border-ink/15 bg-ink/[0.03] px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:border-primary"
                />
              </section>
            )}

            <SolAiSuggestion>
              Based on your &ldquo;{dietLabel}&rdquo; selection
              {favoriteDish ? (
                <>
                  {" "}
                  and love for &ldquo;{favoriteDish}&rdquo;
                </>
              ) : null}
              , we recommend exploring chefs specializing in{" "}
              <strong>South Indian</strong> cuisine for your weekly plan.
            </SolAiSuggestion>

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => router.push("/subscriptions/configure/parameters")}
                className="rounded-control px-6 py-3 text-sm font-semibold text-ink/70 hover:text-ink transition-colors"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => router.push("/subscriptions/configure/chefs")}
                className="rounded-control bg-primary text-white px-6 py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Continue to Chefs →
              </button>
            </div>
          </div>
        </FadeIn>
      </main>
    </div>
  );
}
