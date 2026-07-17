"use client";

import { useState } from "react";
import LocationSelector from "@/components/discovery/LocationSelector";
import FilterChips from "@/components/discovery/FilterChips";
import ChefCard from "@/components/discovery/ChefCard";
import { useNearbyChefs } from "@/lib/api/chefApi";

// Moved from app/page.tsx to app/discover/page.tsx — "/" is now the marketing landing page.
export default function DiscoveryPage() {
  const [filters, setFilters] = useState<string[]>([]);
  const { data: chefs, isLoading } = useNearbyChefs(filters);

  return (
    <main className="px-6 md:px-12 py-8 bg-cream min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl">Chefs near you</h1>
        <LocationSelector />
      </div>

      <FilterChips selected={filters} onChange={setFilters} />

      {isLoading && <p className="mt-6 text-ink/60">Finding chefs near you…</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {chefs?.map((chef) => (
          <ChefCard key={chef.id} chef={chef} />
        ))}
      </div>
    </main>
  );
}
