"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import type { BillingCycle, FulfillmentType } from "@/lib/types/database.types";

export interface MealPlan {
  id: string;
  chefId: string;
  name: string;
  mealType: string | null;
  billingCycle: BillingCycle;
  price: number;
  mealsPerWeek: number | null;
}

export function useMealPlans(chefId: string) {
  return useQuery({
    queryKey: ["chefs", chefId, "meal-plans"],
    queryFn: async (): Promise<MealPlan[]> => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("meal_plans")
        .select("plan_id, chef_id, plan_name, meal_type, billing_cycle, price, meals_per_week")
        .eq("chef_id", chefId)
        .eq("is_active", true);

      if (error) throw error;

      return (data ?? []).map((p) => ({
        id: String(p.plan_id),
        chefId: String(p.chef_id),
        name: p.plan_name,
        mealType: p.meal_type,
        billingCycle: p.billing_cycle,
        price: p.price,
        mealsPerWeek: p.meals_per_week,
      }));
    },
    enabled: !!chefId,
  });
}

export function useCreateSubscription() {
  return useMutation({
    mutationFn: async (payload: {
      userId: number;
      planId: string;
      fulfillmentType: FulfillmentType;
      dietaryPreferences?: string;
      startDate: string; // YYYY-MM-DD
    }) => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("subscriptions")
        .insert({
          user_id: payload.userId,
          plan_id: Number(payload.planId),
          fulfillment_type: payload.fulfillmentType,
          dietary_preferences: payload.dietaryPreferences ?? null,
          start_date: payload.startDate,
          status: "ACTIVE",
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
  });
}

export function useMySubscriptions(userId?: number) {
  return useQuery({
    queryKey: ["subscriptions", "mine", userId],
    queryFn: async () => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("subscriptions")
        .select("subscription_id, plan_id, status, start_date, next_billing_date, meal_plans(plan_name, chef_id, chef_profiles(kitchen_name))")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
    enabled: !!userId,
  });
}
