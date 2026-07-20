"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import type { CartItem } from "@/lib/store/cartStore";
import type { OrderStatus as DbOrderStatus, FulfillmentType as DbFulfillmentType } from "@/lib/types/database.types";

export interface Order {
  id: string;
  chefId: string;
  userId: string;
  status: DbOrderStatus;
  fulfillmentType: DbFulfillmentType;
  subtotal: number;
  deliveryFee: number;
}

function mapOrder(row: any): Order {
  return {
    id: String(row.order_id),
    chefId: String(row.chef_id),
    userId: String(row.user_id),
    status: row.status,
    fulfillmentType: row.fulfillment_type,
    subtotal: row.total_amount - row.delivery_fee,
    deliveryFee: row.delivery_fee,
  };
}

export function useOrderStatus(orderId: string) {
  return useQuery({
    queryKey: ["orders", orderId],
    queryFn: async (): Promise<Order> => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("orders")
        .select("order_id, chef_id, user_id, status, fulfillment_type, total_amount, delivery_fee")
        .eq("order_id", orderId)
        .single();

      if (error) throw error;
      return mapOrder(data);
    },
    enabled: !!orderId,
    // Poll while the order is still in flight — good enough for MVP without a websocket.
    refetchInterval: (query) =>
      query.state.data?.status === "COMPLETED" || query.state.data?.status === "CANCELLED"
        ? false
        : 10_000,
  });
}

/**
 * Creates an order + its line items atomically via the
 * create_order_with_items() Postgres function (supabase/migrations/
 * 0005_create_order_function.sql), which looks up real prices server-side
 * rather than trusting whatever the client sends.
 */
export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      chefId,
      items,
      fulfillmentType,
      deliveryFee,
    }: {
      chefId: string;
      items: CartItem[];
      fulfillmentType: DbFulfillmentType;
      deliveryFee: number;
    }): Promise<string> => {
      const supabase = createClient();
      const { data: orderId, error } = await supabase.rpc("create_order_with_items", {
        p_chef_id: Number(chefId),
        p_fulfillment_type: fulfillmentType,
        p_delivery_fee: deliveryFee,
        p_items: items.map((i) => ({ item_id: Number(i.menuItemId), quantity: i.quantity })),
      });

      if (error) throw error;
      return String(orderId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}

/**
 * Advances an order to the next status and appends a row to
 * order_status_history — this is what the chef order-detail screen and
 * the consumer tracker (StatusStepper) both ultimately read from.
 */
export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ orderId, status }: { orderId: string; status: DbOrderStatus }) => {
      const supabase = createClient();

      const { error: updateError } = await supabase
        .from("orders")
        .update({ status })
        .eq("order_id", orderId);
      if (updateError) throw updateError;

      const { error: historyError } = await supabase
        .from("order_status_history")
        .insert({ order_id: Number(orderId), status });
      if (historyError) throw historyError;
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["orders", variables.orderId] });
      queryClient.invalidateQueries({ queryKey: ["orders", "chef-queue"] });
    },
  });
}

export function useMyOrders(userId?: number) {
  return useQuery({
    queryKey: ["orders", "mine", userId],
    queryFn: async (): Promise<(Order & { chefName: string })[]> => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("orders")
        .select("order_id, chef_id, user_id, status, fulfillment_type, total_amount, delivery_fee, chef_profiles(kitchen_name)")
        .eq("user_id", userId)
        .order("order_date", { ascending: false })
        .limit(5);

      if (error) throw error;
      return (data ?? []).map((row: any) => ({
        ...mapOrder(row),
        chefName: row.chef_profiles?.kitchen_name ?? "Unknown chef",
      }));
    },
    enabled: !!userId,
  });
}

export function useChefOrders() {
  return useQuery({
    queryKey: ["orders", "chef-queue"],
    queryFn: async (): Promise<Order[]> => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("orders")
        .select("order_id, chef_id, user_id, status, fulfillment_type, total_amount, delivery_fee")
        .in("status", ["PLACED", "CONFIRMED", "PREPARING", "READY", "OUT_FOR_DELIVERY"])
        .order("order_date", { ascending: true });

      if (error) throw error;
      return (data ?? []).map(mapOrder);
    },
  });
}
