const FILTERS = ["Veg", "Vegan", "Jain", "Subscription available", "Self-pickup only"];

export default function FilterChips({
  selected,
  onChange,
}: {
  selected: string[];
  onChange: (filters: string[]) => void;
}) {
  const toggle = (filter: string) => {
    onChange(
      selected.includes(filter) ? selected.filter((f) => f !== filter) : [...selected, filter]
    );
  };

  return (
    <div className="flex gap-2 flex-wrap">
      {FILTERS.map((filter) => {
        const active = selected.includes(filter);
        return (
          <button
            key={filter}
            onClick={() => toggle(filter)}
            className={`rounded-control px-3 py-1.5 text-sm border transition-colors ${
              active
                ? "bg-primary text-cream border-primary"
                : "bg-white text-ink/70 border-ink/15 hover:border-primary"
            }`}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}
