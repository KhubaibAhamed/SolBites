const STEPS = ["Parameters", "Diet", "Chefs", "Schedule", "Checkout"] as const;

export default function StepIndicator({ current }: { current: 1 | 2 | 3 | 4 | 5 }) {
  const progressPct = ((current - 1) / (STEPS.length - 1)) * 100;

  return (
    <div className="mb-10">
      <p className="text-xs font-medium tracking-wide text-primary uppercase mb-1">
        Step {current} of {STEPS.length}
      </p>
      <h1 className="font-dmsans font-bold text-2xl text-ink mb-6">{STEPS[current - 1]}</h1>

      <div className="relative h-1 rounded-full bg-ink/10 mb-3">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-primary transition-all"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="flex justify-between">
        {STEPS.map((label, idx) => {
          const stepNumber = idx + 1;
          const isComplete = stepNumber < current;
          const isActive = stepNumber === current;
          return (
            <div key={label} className="flex flex-col items-center gap-1 text-center flex-1">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold ${
                  isComplete || isActive
                    ? "bg-primary text-white"
                    : "bg-ink/10 text-ink/50"
                }`}
              >
                {isComplete ? "✓" : stepNumber}
              </div>
              <span
                className={`text-xs ${
                  isActive ? "text-ink font-medium" : "text-ink/50"
                }`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
