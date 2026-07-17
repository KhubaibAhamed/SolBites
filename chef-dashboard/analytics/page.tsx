import PortalTopBar from "@/components/shared/PortalTopBar";
import PortalNav from "@/components/shared/PortalNav";
import FadeIn from "@/components/shared/FadeIn";

// 4.6 Revenue Analytics Ledger
export default function RevenueAnalyticsPage() {
  const ledger = [
    { date: "Jul 14", desc: "Order — Ayesha K.", amount: 340 },
    { date: "Jul 14", desc: "Subscription payout — Rohit M.", amount: 980 },
    { date: "Jul 13", desc: "Order — Divya S.", amount: 210 },
    { date: "Jul 12", desc: "Order — Priya N.", amount: 175 },
  ];

  return (
    <div className="min-h-screen bg-cream">
      <PortalTopBar role="chef" />
      <div className="flex flex-col md:flex-row px-6 md:px-12 py-8 gap-8">
        <PortalNav role="chef" />
        <main className="flex-1 max-w-2xl space-y-8">
          <FadeIn>
            <h1 className="font-display text-2xl">Revenue</h1>
          </FadeIn>

          <FadeIn delay={0.1} className="grid sm:grid-cols-3 gap-4">
            <StatCard label="This week" value="₹8,240" />
            <StatCard label="This month" value="₹31,600" />
            <StatCard label="Avg. order value" value="₹255" />
          </FadeIn>

          <FadeIn delay={0.2}>
            <h2 className="font-display text-lg mb-3">Ledger</h2>
            <div className="bg-white rounded-card border border-ink/10 divide-y divide-ink/10">
              {ledger.map((entry, i) => (
                <div key={i} className="flex items-center justify-between px-5 py-4 text-sm">
                  <div>
                    <p>{entry.desc}</p>
                    <p className="text-ink/40 text-xs">{entry.date}</p>
                  </div>
                  <span className="font-medium text-secondary">+₹{entry.amount}</span>
                </div>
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
