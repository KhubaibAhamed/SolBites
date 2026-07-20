import Link from "next/link";
import PortalTopBar from "@/components/shared/PortalTopBar";
import PortalNav from "@/components/shared/PortalNav";
import FadeIn from "@/components/shared/FadeIn";
import OrderQueue from "@/components/chef-dashboard/OrderQueue";
import ForecastPanel from "@/components/chef-dashboard/ForecastPanel";

// 4.2 Chef Dashboard Hub
export default function ChefDashboardPage() {
  return (
    <div className="min-h-screen bg-cream">
      <PortalTopBar role="chef" />
      <div className="flex flex-col md:flex-row px-6 md:px-12 py-8 gap-8">
        <PortalNav role="chef" />

        <main className="flex-1 space-y-8">
          <FadeIn>
            <h1 className="font-display text-3xl">Today</h1>
            <p className="text-ink/60 mt-1">Here's your kitchen at a glance.</p>
          </FadeIn>

          <FadeIn delay={0.1} className="grid sm:grid-cols-3 gap-4">
            <StatCard label="Orders today" value="7" />
            <StatCard label="Active subscribers" value="12" />
            <StatCard label="Revenue this week" value="₹8,240" />
          </FadeIn>

          <FadeIn delay={0.2}>
            <OrderQueue />
          </FadeIn>

          <FadeIn delay={0.3}>
            <ForecastPanel />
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
