import Badge from "@/components/shared/Badge";
import PriceTag from "@/components/shared/PriceTag";
import type { Chef } from "@/lib/api/chefApi";

export default function ChefCard({ chef }: { chef: Chef }) {
  return (
    <div className="rounded-card border border-ink/10 bg-white overflow-hidden hover:shadow-md transition-shadow">
      <img src={chef.photoUrl} alt={chef.name} className="w-full h-36 object-cover" />
      <div className="p-4">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-display text-lg">{chef.name}</h3>
          {chef.verified && <Badge label="Verified" />}
        </div>
        <p className="text-sm text-ink/60 mb-2">{chef.cuisines.join(", ")}</p>
        <div className="flex items-center justify-between text-sm">
          <PriceTag fromPrice={chef.fromPrice} />
          <span className="text-ink/50">{chef.distanceKm.toFixed(1)} km away</span>
        </div>
      </div>
    </div>
  );
}
