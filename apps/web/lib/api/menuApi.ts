"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";

export interface ChefMenuItem {
  id: string;
  name: string;
  price: number;
  isVeg: boolean;
  isActive: boolean;
}

/** The signed-in chef's own menu, including inactive items (unlike the
 *  public useMenu() in chefApi.ts, which only shows active items to shoppers). */
export function useChefMenu(chefId?: number) {
  return useQuery({
    queryKey: ["chef-menu", chefId],
    queryFn: async (): Promise<ChefMenuItem[]> => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("menu_items")
        .select("item_id, item_name, price, is_veg, is_active")
        .eq("chef_id", chefId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return (data ?? []).map((i) => ({
        id: String(i.item_id),
        name: i.item_name,
        price: i.price,
        isVeg: i.is_veg,
        isActive: i.is_active,
      }));
    },
    enabled: !!chefId,
  });
}

export function useAddMenuItem(chefId?: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: { name: string; price: number; isVeg: boolean; isActive: boolean }) => {
      if (!chefId) throw new Error("You need a chef profile before adding menu items.");
      const supabase = createClient();
      const { error } = await supabase.from("menu_items").insert({
        chef_id: chefId,
        item_name: payload.name,
        price: payload.price,
        is_veg: payload.isVeg,
        is_active: payload.isActive,
      });
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["chef-menu", chefId] }),
  });
}
