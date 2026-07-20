import Stripe from "stripe";

// Server-only — never import this into a "use client" file. Uses the
// placeholder secret key until you add a real one to .env.local; calls
// will fail with a clear Stripe auth error until then, by design.
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "", {
  apiVersion: "2024-06-20",
});
