"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";

export interface Chef {
  id: string; // chef_id, stringified for use in routes like /chefs/[chefId]
  name: string; // kitchen_name
  photoUrl: string;
  cuisines: string[];
  verified: boolean; // derived from kyc_status === 'VERIFIED'
  rating: number;
  distanceKm: number;
  fromPrice: number;
  responseTimeMinutes: number; // not tracked in the schema yet — see note below
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  isVeg: boolean;
  available: boolean;
}

// Your schema has no photo_url column on chef_profiles yet. Until you add
// one (or wire up a Supabase Storage bucket), we generate a stable
// placeholder avatar from the kitchen name so the UI has something to show.
function placeholderPhoto(name: string) {
  return `https://ui-avatars.com/api/?background=D9622B&color=fff&size=256&name=${encodeURIComponent(name)}`;
}

export function useMyChefProfile(userId?: number) {
  return useQuery({
    queryKey: ["my-chef-profile", userId],
    queryFn: async () => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("chef_profiles")
        .select("chef_id, kitchen_name, kyc_status, is_active")
        .eq("user_id", userId)
        .single();

      if (error) throw error;
      return data;
    },
    enabled: !!userId,
  });
}

export function useNearbyChefs(filters: string[], lat?: number, lng?: number) {
  return useQuery({
    queryKey: ["chefs", "nearby", filters, lat, lng],
    queryFn: async (): Promise<Chef[]> => {
      const supabase = createClient();

      // With a known location, use the haversine RPC (supabase/migrations/
      // 0004_nearby_chefs_function.sql). Without one (e.g. guest hasn't
      // granted location permission yet), fall back to all active chefs.
      const { data, error } = lat != null && lng != null
        ? await supabase.rpc("nearby_chefs", { search_lat: lat, search_lng: lng, radius_km: 15 })
        : await supabase
            .from("chef_profiles")
            .select("chef_id, user_id, kitchen_name, description, cuisine_type, rating")
            .eq("is_active", true);

      if (error) throw error;

      // Cheapest menu item per chef, for the "from ₹X" card price.
      const chefIds = (data ?? []).map((c: any) => c.chef_id);
      const { data: cheapestItems } = chefIds.length
        ? await supabase
            .from("menu_items")
            .select("chef_id, price")
            .in("chef_id", chefIds)
            .eq("is_active", true)
            .order("price", { ascending: true })
        : { data: [] as { chef_id: number; price: number }[] };

      const minPriceByChef = new Map<number, number>();
      for (const item of cheapestItems ?? []) {
        if (!minPriceByChef.has(item.chef_id)) minPriceByChef.set(item.chef_id, item.price);
      }

      let chefs: Chef[] = (data ?? []).map((c: any) => ({
        id: String(c.chef_id),
        name: c.kitchen_name,
        photoUrl: placeholderPhoto(c.kitchen_name),
        cuisines: c.cuisine_type ? c.cuisine_type.split(",").map((s: string) => s.trim()) : [],
        verified: true, // TODO: join kyc_status from chef_profiles once needed in the card UI
        rating: c.rating ?? 0,
        distanceKm: c.distance_km ?? 0,
        fromPrice: minPriceByChef.get(c.chef_id) ?? 0,
        responseTimeMinutes: 15, // not tracked yet — see MenuTab/ForecastPanel notes
      }));

      // Client-side filter chips (Veg/Vegan/Jain/etc.) — cuisine_type + tags
      // don't have a dedicated dietary column yet, so this matches on the
      // free-text cuisine_type field as a placeholder until menu_items.tags
      // is aggregated per chef server-side.
      if (filters.length > 0) {
        chefs = chefs.filter((chef) =>
          filters.some((f) => chef.cuisines.some((c) => c.toLowerCase().includes(f.toLowerCase())))
        );
      }

      return chefs;
    },
  });
}

export function useChefProfile(chefId: string) {
  return useQuery({
    queryKey: ["chefs", chefId],
    queryFn: async (): Promise<Chef> => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("chef_profiles")
        .select("chef_id, kitchen_name, description, cuisine_type, rating, kyc_status")
        .eq("chef_id", chefId)
        .single();

      if (error) throw error;

      return {
        id: String(data.chef_id),
        name: data.kitchen_name,
        photoUrl: placeholderPhoto(data.kitchen_name),
        cuisines: data.cuisine_type ? data.cuisine_type.split(",").map((s: string) => s.trim()) : [],
        verified: data.kyc_status === "VERIFIED",
        rating: data.rating ?? 0,
        distanceKm: 0, // not meaningful on the profile page itself
        fromPrice: 0,
        responseTimeMinutes: 15,
      };
    },
    enabled: !!chefId,
  });
}

export function useMenu(chefId: string) {
  return useQuery({
    queryKey: ["chefs", chefId, "menu"],
    queryFn: async (): Promise<MenuItem[]> => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("menu_items")
        .select("item_id, item_name, price, is_veg, is_active")
        .eq("chef_id", chefId)
        .eq("is_active", true)
        .order("item_name");

      if (error) throw error;

      return (data ?? []).map((item) => ({
        id: String(item.item_id),
        name: item.item_name,
        price: item.price,
        isVeg: item.is_veg,
        available: item.is_active,
      }));
    },
    enabled: !!chefId,
  });
}
