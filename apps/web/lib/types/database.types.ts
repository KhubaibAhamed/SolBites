// Hand-written to match the schema you exported + the auth migration in
// supabase/migrations/0001_auth_link.sql. If you later run
// `supabase gen types typescript`, you can replace this file with the
// generated one — the shape should match.

export type UserRole = "CONSUMER" | "CHEF" | "RIDER" | "ADMIN";
export type KycStatus = "PENDING" | "VERIFIED" | "REJECTED";
export type OrderStatus =
  | "PLACED"
  | "CONFIRMED"
  | "PREPARING"
  | "READY"
  | "OUT_FOR_DELIVERY"
  | "COMPLETED"
  | "CANCELLED";
export type FulfillmentType = "SELF_PICKUP" | "DELIVERY";
export type OrderType = "ONE_OFF" | "CUSTOM_REQUEST" | "SUBSCRIPTION";
export type PaymentStatus = "PENDING" | "SUCCEEDED" | "FAILED" | "REFUNDED";
export type SubscriptionStatus = "ACTIVE" | "PAUSED" | "CANCELLED";
export type BillingCycle = "DAILY" | "WEEKLY" | "MONTHLY";

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          user_id: number;
          auth_id: string; // uuid, links to auth.users(id) — see migration 0001
          name: string;
          email: string;
          phone: string | null;
          role: UserRole;
          latitude: number | null;
          longitude: number | null;
          created_at: string;
        };
        Insert: {
          user_id?: number;
          auth_id: string;
          name: string;
          email: string;
          phone?: string | null;
          role?: UserRole;
          latitude?: number | null;
          longitude?: number | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["users"]["Insert"]>;
      };
      chef_profiles: {
        Row: {
          chef_id: number;
          user_id: number;
          kitchen_name: string;
          description: string | null;
          cuisine_type: string | null;
          fssai_number: string | null;
          kyc_status: KycStatus;
          kyc_document_url: string | null;
          daily_capacity: number | null;
          current_daily_orders: number;
          delivery_radius_km: number | null;
          rating: number | null;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          chef_id?: number;
          user_id: number;
          kitchen_name: string;
          description?: string | null;
          cuisine_type?: string | null;
          fssai_number?: string | null;
          kyc_status?: KycStatus;
          kyc_document_url?: string | null;
          daily_capacity?: number | null;
          current_daily_orders?: number;
          delivery_radius_km?: number | null;
          rating?: number | null;
          is_active?: boolean;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["chef_profiles"]["Insert"]>;
      };
      menu_items: {
        Row: {
          item_id: number;
          chef_id: number;
          item_name: string;
          description: string | null;
          price: number;
          is_veg: boolean;
          tags: string | null;
          available_quantity: number | null;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          item_id?: number;
          chef_id: number;
          item_name: string;
          description?: string | null;
          price: number;
          is_veg?: boolean;
          tags?: string | null;
          available_quantity?: number | null;
          is_active?: boolean;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["menu_items"]["Insert"]>;
      };
      meal_plans: {
        Row: {
          plan_id: number;
          chef_id: number;
          plan_name: string;
          meal_type: string | null;
          billing_cycle: BillingCycle;
          price: number;
          meals_per_week: number | null;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          plan_id?: number;
          chef_id: number;
          plan_name: string;
          meal_type?: string | null;
          billing_cycle: BillingCycle;
          price: number;
          meals_per_week?: number | null;
          is_active?: boolean;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["meal_plans"]["Insert"]>;
      };
      orders: {
        Row: {
          order_id: number;
          user_id: number;
          chef_id: number;
          subscription_id: number | null;
          rider_id: number | null;
          fulfillment_type: FulfillmentType;
          order_type: OrderType;
          grocery_source: string | null;
          delivery_fee: number;
          total_amount: number;
          status: OrderStatus;
          order_date: string;
          delivery_date: string | null;
          updated_at: string;
        };
        Insert: {
          order_id?: number;
          user_id: number;
          chef_id: number;
          subscription_id?: number | null;
          rider_id?: number | null;
          fulfillment_type: FulfillmentType;
          order_type?: OrderType;
          grocery_source?: string | null;
          delivery_fee?: number;
          total_amount: number;
          status?: OrderStatus;
          order_date?: string;
          delivery_date?: string | null;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["orders"]["Insert"]>;
      };
      order_items: {
        Row: {
          order_item_id: number;
          order_id: number;
          item_id: number;
          quantity: number;
          price_at_order: number;
        };
        Insert: {
          order_item_id?: number;
          order_id: number;
          item_id: number;
          quantity: number;
          price_at_order: number;
        };
        Update: Partial<Database["public"]["Tables"]["order_items"]["Insert"]>;
      };
      order_status_history: {
        Row: {
          history_id: number;
          order_id: number;
          status: OrderStatus;
          updated_by: number | null;
          timestamp: string;
        };
        Insert: {
          history_id?: number;
          order_id: number;
          status: OrderStatus;
          updated_by?: number | null;
          timestamp?: string;
        };
        Update: Partial<Database["public"]["Tables"]["order_status_history"]["Insert"]>;
      };
      subscriptions: {
        Row: {
          subscription_id: number;
          user_id: number;
          plan_id: number;
          fulfillment_type: FulfillmentType;
          dietary_preferences: string | null;
          start_date: string;
          end_date: string | null;
          status: SubscriptionStatus;
          next_billing_date: string | null;
          stripe_subscription_id: string | null;
          created_at: string;
        };
        Insert: {
          subscription_id?: number;
          user_id: number;
          plan_id: number;
          fulfillment_type: FulfillmentType;
          dietary_preferences?: string | null;
          start_date: string;
          end_date?: string | null;
          status?: SubscriptionStatus;
          next_billing_date?: string | null;
          stripe_subscription_id?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["subscriptions"]["Insert"]>;
      };
      payments: {
        Row: {
          payment_id: number;
          user_id: number;
          order_id: number | null;
          subscription_id: number | null;
          amount: number;
          currency: string;
          payment_status: PaymentStatus;
          stripe_payment_id: string | null;
          transaction_date: string;
        };
        Insert: {
          payment_id?: number;
          user_id: number;
          order_id?: number | null;
          subscription_id?: number | null;
          amount: number;
          currency?: string;
          payment_status?: PaymentStatus;
          stripe_payment_id?: string | null;
          transaction_date?: string;
        };
        Update: Partial<Database["public"]["Tables"]["payments"]["Insert"]>;
      };
      reviews_kudos: {
        Row: {
          review_id: number;
          user_id: number;
          chef_id: number;
          order_id: number | null;
          rating: number;
          comment: string | null;
          kudos_tag: string | null;
          created_at: string;
        };
        Insert: {
          review_id?: number;
          user_id: number;
          chef_id: number;
          order_id?: number | null;
          rating: number;
          comment?: string | null;
          kudos_tag?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["reviews_kudos"]["Insert"]>;
      };
    };
  };
}
