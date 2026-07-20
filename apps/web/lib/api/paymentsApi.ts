"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";

export interface Payment {
  id: string;
  amount: number;
  currency: string;
  status: string;
  date: string;
  description: string;
}

export function useMyPayments(userId?: number) {
  return useQuery({
    queryKey: ["payments", "mine", userId],
    queryFn: async (): Promise<Payment[]> => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("payments")
        .select("payment_id, amount, currency, payment_status, transaction_date, order_id, subscription_id")
        .eq("user_id", userId)
        .order("transaction_date", { ascending: false });

      if (error) throw error;

      return (data ?? []).map((p) => ({
        id: String(p.payment_id),
        amount: p.amount,
        currency: p.currency,
        status: p.payment_status,
        date: new Date(p.transaction_date).toLocaleDateString("en-IN", {
          month: "short",
          day: "numeric",
        }),
        description: p.order_id
          ? `Order #${p.order_id}`
          : p.subscription_id
          ? `Subscription #${p.subscription_id}`
          : "Payment",
      }));
    },
    enabled: !!userId,
  });
}
