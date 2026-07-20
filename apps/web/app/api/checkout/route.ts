import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe/client";
import { createClient } from "@/lib/supabase/server";

// POST { orderId } -> { url } (Stripe-hosted checkout page) or a clear
// error if Stripe isn't configured yet. Only creates the Session; the
// actual payment confirmation + `payments` row write happens in
// app/api/webhooks/stripe/route.ts once Stripe calls us back — never
// trust a client-reported "payment succeeded".
export async function POST(request: Request) {
  const { orderId } = await request.json();

  if (!orderId) {
    return NextResponse.json({ error: "orderId is required" }, { status: 400 });
  }

  const supabase = createClient();
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .select("order_id, total_amount, user_id")
    .eq("order_id", orderId)
    .single();

  if (orderError || !order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY.includes("PLACEHOLDER")) {
    return NextResponse.json(
      {
        error: "not_configured",
        message:
          "Stripe isn't connected yet — add a real STRIPE_SECRET_KEY to .env.local to enable real payments.",
      },
      { status: 501 }
    );
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: { name: `SolBites order #${order.order_id}` },
            unit_amount: Math.round(order.total_amount * 100), // paise
          },
          quantity: 1,
        },
      ],
      metadata: { order_id: String(order.order_id), user_id: String(order.user_id) },
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/orders/${order.order_id}?paid=1`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/checkout?cancelled=1`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    return NextResponse.json({ error: "stripe_error", message: err.message }, { status: 502 });
  }
}
