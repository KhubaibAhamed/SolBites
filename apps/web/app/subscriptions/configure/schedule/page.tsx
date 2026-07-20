"use client";

import { useRouter } from "next/navigation";
import WizardTopBar from "@/components/subscription-wizard/WizardTopBar";
import FadeIn from "@/components/shared/FadeIn";
import StepIndicator from "@/components/subscription-wizard/StepIndicator";
import { MOCK_CHEFS } from "@/components/subscription-wizard/mockChefs";
import SectionIcon from "@/components/subscription-wizard/SectionIcon";
import {
  useSubscriptionWizardStore,
  type DayStatus,
} from "@/lib/store/subscriptionWizardStore";

// 3.3d Subscription Wizard — Step 4: Manage Schedule
export default function SubscriptionSchedulePage() {
  const router = useRouter();
  const {
    schedule,
    setDayStatus,
    highProteinSaturdayAdded,
    acceptHighProteinSaturday,
    selectedChefId,
  } = useSubscriptionWizardStore();

  const primaryChef = MOCK_CHEFS.find((c) => c.id === selectedChefId);

  return (
    <div className="min-h-screen bg-cream">
      <WizardTopBar />
      <main className="max-w-4xl mx-auto px-6 py-10">
        <FadeIn>
          <StepIndicator current={4} />

          <div className="space-y-8">
            <section className="bg-white rounded-card border border-ink/10 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3">
                  <SectionIcon variant="calendar" />
                  <h2 className="font-dmsans font-bold text-lg text-ink">Weekly Calendar</h2>
                </div>
                <span className="flex items-center gap-2 rounded-full border border-ink/15 px-3 py-1.5 text-xs text-ink/60">
                  <span className="w-4 h-4 rounded-full border border-ink/30 flex items-center justify-center text-[10px]">
                    i
                  </span>
                  Changes sync with your primary chef.
                </span>
              </div>

              <div className="flex gap-4 overflow-x-auto pb-2">
                {schedule.map((d) => (
                  <DayCard
                    key={d.day}
                    day={d.day}
                    date={d.date}
                    status={d.status}
                    onPause={() => setDayStatus(d.day, "paused")}
                    onSkip={() => setDayStatus(d.day, "skipped")}
                    onActivate={() => setDayStatus(d.day, "active")}
                  />
                ))}
                {highProteinSaturdayAdded && (
                  <DayCard
                    day="Saturday"
                    date="17 May"
                    status="active"
                    subtitle="High-Protein Brunch"
                    onPause={() => {}}
                    onSkip={() => {}}
                    onActivate={() => {}}
                  />
                )}
              </div>
            </section>

            <section className="rounded-card border border-primary/15 bg-primary/5 p-6">
              <div className="flex gap-4">
                <div className="shrink-0 w-11 h-11 rounded-full bg-ink flex items-center justify-center text-mustard">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l1.8 5.6L19.5 9l-5.7 1.4L12 16l-1.8-5.6L4.5 9l5.7-1.4L12 2z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="font-dmsans font-bold text-base text-primary mb-1">
                    Sol AI Optimization
                  </p>
                  <p className="text-sm text-ink/80 leading-relaxed mb-4">
                    Based on your nutritional goals for Step 2, I recommend adding a{" "}
                    <strong>High-Protein Saturday</strong> brunch. Chef Marco has
                    availability!
                  </p>
                  <button
                    type="button"
                    disabled={highProteinSaturdayAdded}
                    onClick={acceptHighProteinSaturday}
                    className="rounded-control bg-primary text-white px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {highProteinSaturdayAdded ? "✓ Added to schedule" : "Accept Recommendation ⚡"}
                  </button>
                </div>
              </div>
            </section>

            {primaryChef && (
              <p className="text-xs text-ink/50">
                Primary chef for this schedule: <strong>{primaryChef.name}</strong>
              </p>
            )}

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => router.push("/subscriptions/configure/chefs")}
                className="rounded-control px-6 py-3 text-sm font-semibold text-ink/70 hover:text-ink transition-colors"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => router.push("/subscriptions/configure/checkout")}
                className="rounded-control bg-primary text-white px-6 py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Proceed to Checkout →
              </button>
            </div>
          </div>
        </FadeIn>
      </main>
    </div>
  );
}

function DayCard({
  day,
  date,
  status,
  subtitle,
  onPause,
  onSkip,
  onActivate,
}: {
  day: string;
  date: string;
  status: DayStatus;
  subtitle?: string;
  onPause: () => void;
  onSkip: () => void;
  onActivate: () => void;
}) {
  const isSkipped = status === "skipped";
  const isPaused = status === "paused";

  return (
    <div
      className={`shrink-0 w-40 rounded-card border p-4 text-center ${
        isSkipped ? "border-ink/10 bg-ink/[0.02]" : "border-primary/40"
      }`}
    >
      <p className="text-[10px] tracking-wide text-ink/50 uppercase mb-1">{day}</p>
      <p className={`font-dmsans font-bold text-lg mb-4 ${isSkipped ? "text-ink/30" : "text-ink"}`}>
        {date}
      </p>

      <div className="relative w-14 h-14 mx-auto mb-4">
        <div
          className={`w-14 h-14 rounded-full flex items-center justify-center text-lg font-dmsans font-bold ${
            isSkipped
              ? "bg-ink/5 text-ink/20"
              : "bg-mustard/25 text-primary/60 ring-2 ring-primary/40"
          }`}
        >
          {isSkipped ? "–" : "👤"}
        </div>
        {!isSkipped && (
          <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-secondary text-cream text-[10px] flex items-center justify-center">
            ✓
          </span>
        )}
      </div>

      {subtitle && !isSkipped && (
        <p className="text-[10px] text-ink/50 mb-2 -mt-2">{subtitle}</p>
      )}

      {isSkipped ? (
        <button
          type="button"
          onClick={onActivate}
          className="text-xs font-semibold text-primary hover:underline"
        >
          Activate
        </button>
      ) : (
        <div className="space-y-2">
          <button
            type="button"
            onClick={onPause}
            className={`w-full rounded-control border py-2 text-xs font-medium flex items-center justify-center gap-1 ${
              isPaused ? "border-primary text-primary bg-primary/5" : "border-ink/15 text-ink/70"
            }`}
          >
            ⏸ {isPaused ? "Paused" : "Pause"}
          </button>
          <button
            type="button"
            onClick={onSkip}
            className="w-full rounded-control border border-ink/15 py-2 text-xs font-medium text-ink/70 flex items-center justify-center gap-1"
          >
            ⏭ Skip
          </button>
        </div>
      )}
    </div>
  );
}
