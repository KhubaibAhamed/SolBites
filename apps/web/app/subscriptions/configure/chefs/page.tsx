"use client";

import { useRouter } from "next/navigation";
import WizardTopBar from "@/components/subscription-wizard/WizardTopBar";
import FadeIn from "@/components/shared/FadeIn";
import StepIndicator from "@/components/subscription-wizard/StepIndicator";
import SolAiSuggestion from "@/components/subscription-wizard/SolAiSuggestion";
import { MOCK_CHEFS } from "@/components/subscription-wizard/mockChefs";
import { useSubscriptionWizardStore } from "@/lib/store/subscriptionWizardStore";

// 3.3c Subscription Wizard — Step 3: Neighborhood Chefs
export default function SubscriptionChefsPage() {
  const router = useRouter();
  const { selectedChefId, setSelectedChefId } = useSubscriptionWizardStore();

  return (
    <div className="min-h-screen bg-cream">
      <WizardTopBar />
      <main className="max-w-4xl mx-auto px-6 py-10">
        <FadeIn>
          <StepIndicator current={3} />

          <div className="space-y-8">
            <SolAiSuggestion>
              Chef <strong>Rajesh</strong> is a <strong className="text-secondary">98% match</strong>{" "}
              for your culinary baseline! His expertise in traditional spices aligns with
              your preference for authentic heat.
            </SolAiSuggestion>

            <section>
              <h2 className="font-dmsans font-bold text-lg text-ink mb-4">Eligible Chefs Near You</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {MOCK_CHEFS.map((chef) => {
                  const isSelected = selectedChefId === chef.id;
                  return (
                    <div
                      key={chef.id}
                      className={`rounded-card border-2 overflow-hidden bg-white transition-colors ${
                        isSelected ? "border-primary" : "border-ink/10"
                      }`}
                    >
                      <div className="relative h-36 bg-mustard/20 flex items-center justify-center">
                        <span className="text-4xl font-dmsans font-bold text-primary/40">
                          {chef.name.split(" ")[1]?.[0] ?? chef.name[0]}
                        </span>
                        {chef.certified && (
                          <span className="absolute top-3 right-3 rounded-full bg-secondary text-cream text-[10px] font-medium px-2 py-1">
                            FSSAI Certified
                          </span>
                        )}
                      </div>
                      <div className="p-5">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-dmsans font-bold text-base text-ink">{chef.name}</h3>
                          <span className="flex items-center gap-1 text-xs font-semibold text-primary">
                            ★ {chef.rating.toFixed(1)}
                          </span>
                        </div>
                        <p className="text-xs text-ink/50 mb-3">{chef.specialty}</p>
                        <p className="text-sm text-ink/70 leading-relaxed mb-4 line-clamp-3">
                          {chef.bio}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedChefId(isSelected ? null : chef.id)
                          }
                          className={`w-full rounded-full border py-2.5 text-sm font-medium transition-colors ${
                            isSelected
                              ? "bg-primary text-white border-primary"
                              : "border-primary text-primary hover:bg-primary/5"
                          }`}
                        >
                          {isSelected ? "✓ Chef Selected" : "+ Select Chef"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => router.push("/subscriptions/configure/diet")}
                className="rounded-control px-6 py-3 text-sm font-semibold text-ink/70 hover:text-ink transition-colors"
              >
                ← Back
              </button>
              <button
                type="button"
                disabled={!selectedChefId}
                onClick={() => router.push("/subscriptions/configure/schedule")}
                className="rounded-control bg-primary text-white px-6 py-3 text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Review Schedule →
              </button>
            </div>
          </div>
        </FadeIn>
      </main>
    </div>
  );
}
