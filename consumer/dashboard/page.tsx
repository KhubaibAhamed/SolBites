import Link from "next/link";
import PortalTopBar from "@/components/shared/PortalTopBar";
import PortalNav from "@/components/shared/PortalNav";
import FadeIn from "@/components/shared/FadeIn";

// 3.1 Consumer Dashboard
export default function ConsumerDashboardPage() {
  return (
    <div className="min-h-screen bg-cream">
      <PortalTopBar role="consumer" />
      <div className="flex flex-col md:flex-row px-6 md:px-12 py-8 gap-8">
        <PortalNav role="consumer" />

        <main className="flex-1 space-y-8">
          <FadeIn>
            <h1 className="font-display text-3xl">Welcome back</h1>
            <p className="text-ink/60 mt-1">Here's what's happening with your meals.</p>
          </FadeIn>

          <FadeIn delay={0.1} className="grid sm:grid-cols-3 gap-4">
            <StatCard label="Active subscription" value="Weekly · Rina's Kitchen" />
            <StatCard label="Order in progress" value="1" />
            <StatCard label="Saved chefs" value="4" />
          </FadeIn>

          <FadeIn delay={0.2}>
            <h2 className="font-display text-xl mb-3">Recent orders</h2>
            <div className="bg-white rounded-card border border-ink/10 divide-y divide-ink/10">
              {[
                { id: "ord_1", chef: "Rina's Kitchen", status: "Preparing" },
                { id: "ord_2", chef: "Amma's Table", status: "Completed" },
              ].map((o) => (
                <Link
                  key={o.id}
                  href={`/orders/${o.id}`}
                  className="flex items-center justify-between px-5 py-4 hover:bg-ink/[0.02] transition-colors"
                >
                  <span>{o.chef}</span>
                  <span className="text-sm text-ink/50">{o.status}</span>
                </Link>
              ))}
            </div>
          </FadeIn>
        </main>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white rounded-card border border-ink/10 p-5">
      <p className="text-xs uppercase tracking-wide text-ink/50">{label}</p>
      <p className="font-display text-lg mt-1">{value}</p>
    </div>
  );
}
