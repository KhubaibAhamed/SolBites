import PortalTopBar from "@/components/shared/PortalTopBar";
import PortalNav from "@/components/shared/PortalNav";
import FadeIn from "@/components/shared/FadeIn";

// 3.7 Consumer Account & Billing Log
export default function ConsumerAccountPage() {
  const transactions = [
    { id: "txn_1", date: "Jul 14", desc: "Order — Rina's Kitchen", amount: 340 },
    { id: "txn_2", date: "Jul 10", desc: "Weekly subscription — Amma's Table", amount: 980 },
    { id: "txn_3", date: "Jul 3", desc: "Order — Rina's Kitchen", amount: 210 },
  ];

  return (
    <div className="min-h-screen bg-cream">
      <PortalTopBar role="consumer" />
      <div className="flex flex-col md:flex-row px-6 md:px-12 py-8 gap-8">
        <PortalNav role="consumer" />

        <main className="flex-1 max-w-2xl space-y-8">
          <FadeIn>
            <h1 className="font-display text-2xl">Account & billing</h1>
          </FadeIn>

          <FadeIn delay={0.1} className="bg-white rounded-card border border-ink/10 p-6">
            <h2 className="font-display text-lg mb-3">Profile</h2>
            <div className="space-y-3 text-sm">
              <Field label="Name" value="—" />
              <Field label="Email" value="—" />
              <Field label="Delivery address" value="—" />
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h2 className="font-display text-lg mb-3">Billing history</h2>
            <div className="bg-white rounded-card border border-ink/10 divide-y divide-ink/10">
              {transactions.map((t) => (
                <div key={t.id} className="flex items-center justify-between px-5 py-4 text-sm">
                  <div>
                    <p>{t.desc}</p>
                    <p className="text-ink/40 text-xs">{t.date}</p>
                  </div>
                  <span className="font-medium">₹{t.amount}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </main>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-ink/50">{label}</span>
      <span>{value}</span>
    </div>
  );
}
