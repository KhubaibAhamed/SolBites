"use client";

import { useState } from "react";
import PortalTopBar from "@/components/shared/PortalTopBar";
import FadeIn from "@/components/shared/FadeIn";
import ChefHeader from "@/components/chef-profile/ChefHeader";
import MenuTab from "@/components/chef-profile/MenuTab";
import SubscriptionTab from "@/components/chef-profile/SubscriptionTab";
import ReviewsTab from "@/components/chef-profile/ReviewsTab";
import { useChefProfile } from "@/lib/api/chefApi";

type Tab = "menu" | "subscription" | "reviews";

// 3.2 Chef Profile / Customizer
export default function ChefProfilePage({ params }: { params: { chefId: string } }) {
  const [activeTab, setActiveTab] = useState<Tab>("menu");
  const { data: chef, isLoading } = useChefProfile(params.chefId);

  return (
    <div className="min-h-screen bg-cream">
      <PortalTopBar role="consumer" />
      <main className="max-w-3xl mx-auto px-6 py-10">
        {isLoading || !chef ? (
          <p className="text-ink/60">Loading chef profile…</p>
        ) : (
          <FadeIn>
            <ChefHeader chef={chef} />

            <div className="flex gap-1 bg-ink/5 rounded-control p-1 mt-8 w-fit">
              {(["menu", "subscription", "reviews"] as Tab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-control px-4 py-2 text-sm capitalize transition-colors ${
                    activeTab === tab ? "bg-white shadow-sm font-medium" : "text-ink/60"
                  }`}
                >
                  {tab === "subscription" ? "Subscription plans" : tab}
                </button>
              ))}
            </div>

            <div className="mt-6">
              {activeTab === "menu" && <MenuTab chefId={params.chefId} />}
              {activeTab === "subscription" && <SubscriptionTab chefId={params.chefId} />}
              {activeTab === "reviews" && <ReviewsTab chefId={params.chefId} />}
            </div>
          </FadeIn>
        )}
      </main>
    </div>
  );
}
