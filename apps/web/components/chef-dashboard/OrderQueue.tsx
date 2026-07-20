import Link from "next/link";

export default function OrderQueue() {
  return (
    <section className="bg-white rounded-card border border-ink/10 p-6">
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-display text-lg">Today's orders</h2>
        <Link href="/chef-dashboard/orders" className="text-sm text-primary font-medium">
          View all →
        </Link>
      </div>
      <p className="text-ink/60 text-sm">
        3 orders in progress right now.
      </p>
    </section>
  );
}
