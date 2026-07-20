"use client";

import { useState } from "react";
import { useUserStore } from "@/lib/store/userStore";
import { useMyChefProfile } from "@/lib/api/chefApi";
import { useChefMenu, useAddMenuItem } from "@/lib/api/menuApi";

export default function MenuItemEditor() {
  const user = useUserStore((s) => s.user);
  const { data: chefProfile } = useMyChefProfile(user?.userId);
  const { data: items, isLoading } = useChefMenu(chefProfile?.chef_id);
  const addItem = useAddMenuItem(chefProfile?.chef_id);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [isVeg, setIsVeg] = useState(true);
  const [available, setAvailable] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const save = async () => {
    setError(null);
    const numericPrice = Number(price);
    if (!name.trim() || !numericPrice) {
      setError("Add a dish name and a valid price.");
      return;
    }
    try {
      await addItem.mutateAsync({ name, price: numericPrice, isVeg, isActive: available });
      setName("");
      setPrice("");
    } catch (err: any) {
      setError(err.message || "Couldn't save this item.");
    }
  };

  if (!chefProfile) {
    return (
      <p className="text-sm text-ink/60">
        Finish chef onboarding to unlock menu management.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <input
          placeholder="Dish name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-control border border-ink/15 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <input
          placeholder="Price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full rounded-control border border-ink/15 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <div className="flex items-center gap-4 text-sm text-ink/70">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={isVeg} onChange={(e) => setIsVeg(e.target.checked)} />
            Vegetarian
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={available}
              onChange={(e) => setAvailable(e.target.checked)}
            />
            Available today
          </label>
        </div>

        {error && <p className="text-sm text-primary">{error}</p>}

        <button
          onClick={save}
          disabled={addItem.isPending}
          className="w-full rounded-control bg-primary text-cream py-2.5 font-medium hover:opacity-90 transition-opacity disabled:opacity-60"
        >
          {addItem.isPending ? "Saving…" : "Add dish"}
        </button>
      </div>

      <div>
        <h3 className="font-display text-base mb-2">Your menu</h3>
        {isLoading && <p className="text-sm text-ink/50">Loading…</p>}
        {!isLoading && items?.length === 0 && (
          <p className="text-sm text-ink/50">No dishes yet — add your first one above.</p>
        )}
        <div className="divide-y divide-ink/10">
          {items?.map((item) => (
            <div key={item.id} className="flex items-center justify-between py-2 text-sm">
              <span>
                {item.name} {item.isVeg ? "🟢" : "🔴"}
              </span>
              <span className="text-ink/60">
                ₹{item.price} {!item.isActive && "· inactive"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
