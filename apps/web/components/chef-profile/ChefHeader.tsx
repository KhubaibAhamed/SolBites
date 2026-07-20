import Badge from "@/components/shared/Badge";
import type { Chef } from "@/lib/api/chefApi";

export default function ChefHeader({ chef }: { chef: Chef }) {
  return (
    <header className="flex items-center gap-4">
      <img
        src={chef.photoUrl}
        alt={chef.name}
        className="w-20 h-20 rounded-full object-cover"
      />
      <div>
        <h1 className="font-display text-2xl">{chef.name}</h1>
        <div className="flex items-center gap-2 mt-1">
          {chef.verified && <Badge label="Verified" />}
          <p className="text-sm text-ink/60">
            {chef.rating.toFixed(1)} ★ · {chef.distanceKm.toFixed(1)} km · {chef.responseTimeMinutes} min response
          </p>
        </div>
      </div>
    </header>
  );
}
