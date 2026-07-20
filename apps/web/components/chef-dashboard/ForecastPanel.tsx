import Link from "next/link";

export default function ForecastPanel() {
  return (
    <section className="bg-white rounded-card border border-ink/10 p-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg">Tomorrow's forecast</h2>
        <Link href="/chef-dashboard/forecast" className="text-sm text-primary font-medium">
          Open console →
        </Link>
      </div>
      <p className="text-ink/60 text-sm mt-2">
        AI demand forecasting arrives once there's enough order history to predict from.
      </p>
    </section>
  );
}
