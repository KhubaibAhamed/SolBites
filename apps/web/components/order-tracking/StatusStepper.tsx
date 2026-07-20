const STEPS = ["PLACED", "CONFIRMED", "PREPARING", "READY", "OUT_FOR_DELIVERY", "COMPLETED"];

export default function StatusStepper({
  status,
  fulfillmentType,
}: {
  status: string;
  fulfillmentType: "SELF_PICKUP" | "DELIVERY";
}) {
  const steps = fulfillmentType === "SELF_PICKUP"
    ? STEPS.filter((s) => s !== "OUT_FOR_DELIVERY")
    : STEPS;
  const currentIndex = steps.indexOf(status);

  return (
    <ol className="flex flex-col gap-4">
      {steps.map((step, i) => {
        const done = i <= currentIndex;
        return (
          <li key={step} className="flex items-center gap-3">
            <span
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                done ? "bg-primary" : "bg-ink/15"
              }`}
            />
            <span className={`text-sm ${done ? "text-ink" : "text-ink/40"}`}>
              {step.replace(/_/g, " ")}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
