"use client";

import { useState } from "react";
import { useMenu } from "@/lib/api/chefApi";
import { useCartStore } from "@/lib/store/cartStore";
import PriceTag from "@/components/shared/PriceTag";
import CustomRequestModal from "@/components/chef-profile/CustomRequestModal";

export default function MenuTab({ chefId }: { chefId: string }) {
  const { data: menuItems } = useMenu(chefId);
  const { addItem } = useCartStore();
  const [showCustomRequest, setShowCustomRequest] = useState(false);

  return (
    <div className="bg-white rounded-card border border-ink/10 divide-y divide-ink/10">
      {menuItems?.map((item) => (
        <div key={item.id} className="flex items-center justify-between px-5 py-4">
          <div>
            <p className="font-medium">{item.name} {item.isVeg ? "🟢" : "🔴"}</p>
            <PriceTag fromPrice={item.price} />
          </div>
          <button
            onClick={() => addItem(chefId, item.id, item.name, item.price)}
            className="rounded-control bg-primary text-cream text-sm px-4 py-2 hover:opacity-90 transition-opacity"
          >
            Add
          </button>
        </div>
      ))}

      <div className="px-5 py-4">
        <button
          onClick={() => setShowCustomRequest(true)}
          className="text-sm text-primary font-medium"
        >
          Request a custom dish →
        </button>
      </div>

      {showCustomRequest && (
        <CustomRequestModal chefId={chefId} onClose={() => setShowCustomRequest(false)} />
      )}
    </div>
  );
}
