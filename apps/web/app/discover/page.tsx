"use client";

import { useState } from "react";
import LocationSelector from "@/components/discovery/LocationSelector";
import FilterChips from "@/components/discovery/FilterChips";
import ChefCard from "@/components/discovery/ChefCard";
import { useNearbyChefs } from "@/lib/api/chefApi";

// Moved from app/page.tsx to app/discover/page.tsx — "/" is now the marketing landing page.
export default function DiscoveryPage() {
  const [filters, setFilters] = useState<string[]>([]);
  const [coords, setCoords] = useState<{ lat: number | null; lng: number | null }>({
    lat: null,
    lng: null,
  });

  const { data: chefs, isLoading, error } = useNearbyChefs(
    filters,
    coords.lat ?? undefined,
    coords.lng ?? undefined
  );

  return (
    <main className="px-6 md:px-12 py-8 bg-cream min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl">Chefs near you</h1>
        <LocationSelector onLocationChange={(lat, lng) => setCoords({ lat, lng })} />
      </div>

      <FilterChips selected={filters} onChange={setFilters} />

      {isLoading && <p className="mt-6 text-ink/60">Finding chefs near you…</p>}
      {error && (
        <p className="mt-6 text-primary text-sm">
          Couldn't load chefs — check your Supabase connection in .env.local.
        </p>
      )}
      {!isLoading && !error && chefs?.length === 0 && (
        <p className="mt-6 text-ink/60">No chefs found nearby yet.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {chefs?.map((chef) => (
          <ChefCard key={chef.id} chef={chef} />
        ))}
      </div>
    </main>
  );
}
