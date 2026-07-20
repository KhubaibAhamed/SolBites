export default function PlanCard({
  plan,
  selected,
  onSelect,
}: {
  plan: "daily" | "weekly" | "monthly";
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className={`rounded-control border-2 py-3 text-sm font-medium transition-colors ${
        selected ? "border-primary bg-primary/5" : "border-ink/10"
      }`}
    >
      {plan.charAt(0).toUpperCase() + plan.slice(1)}
    </button>
  );
}
