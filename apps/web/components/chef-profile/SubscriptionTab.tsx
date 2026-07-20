import Link from "next/link";

export default function SubscriptionTab({ chefId }: { chefId: string }) {
  // Per the sitemap: guests can browse chefs freely, but subscribing requires an
  // account. Real gating (checking userStore) lands with Stage 7's auth wiring —
  // this is the UI path so the flow is navigable end-to-end.
  return (
    <div className="bg-white rounded-card border border-ink/10 p-6">
      <p className="text-ink/70 mb-4">Subscribe for daily or weekly meals from this chef.</p>
      <Link
        href={`/subscriptions/new?chefId=${chefId}`}
        className="inline-block rounded-control bg-secondary text-cream px-5 py-2.5 text-sm font-medium"
      >
        Set up subscription
      </Link>
      <p className="text-xs text-ink/40 mt-2">
        You'll need to{" "}
        <Link href="/sign-in" className="text-primary underline">
          sign in
        </Link>{" "}
        to complete a subscription.
      </p>
    </div>
  );
}
