import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe/client";
import { createServiceRoleClient } from "@/lib/supabase/server";

// Stripe calls this after a payment actually completes (or fails) — this
// is the ONLY place a `payments` row or an order's paid status should be
// written from, since it's the only party that can prove the charge
// really happened (via the signed webhook payload). Uses the service_role
// client because this runs with no user session — it's Stripe calling us,
// not a signed-in browser.
export async function POST(request: Request) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!process.env.STRIPE_WEBHOOK_SECRET || process.env.STRIPE_WEBHOOK_SECRET.includes("PLACEHOLDER")) {
    return NextResponse.json(
      { error: "Webhook secret not configured — add STRIPE_WEBHOOK_SECRET to .env.local" },
      { status: 501 }
    );
  }

  let event: ReturnType<typeof stripe.webhooks.constructEvent>;
  try {
    event = stripe.webhooks.constructEvent(body, signature!, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook signature verification failed: ${err.message}` }, { status: 400 });
  }

  const supabase = createServiceRoleClient();

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as any;
    const orderId = Number(session.metadata?.order_id);
    const userId = Number(session.metadata?.user_id);

    if (orderId) {
      await supabase.from("payments").insert({
        user_id: userId,
        order_id: orderId,
        amount: session.amount_total / 100,
        currency: session.currency,
        payment_status: "SUCCEEDED",
        stripe_payment_id: session.payment_intent,
      });

      await supabase.from("orders").update({ status: "CONFIRMED" }).eq("order_id", orderId);
      await supabase.from("order_status_history").insert({
        order_id: orderId,
        status: "CONFIRMED",
      });
    }
  }

  return NextResponse.json({ received: true });
}
