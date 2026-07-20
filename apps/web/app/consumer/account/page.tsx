"use client";

import PortalTopBar from "@/components/shared/PortalTopBar";
import PortalNav from "@/components/shared/PortalNav";
import FadeIn from "@/components/shared/FadeIn";
import { useUserStore } from "@/lib/store/userStore";
import { useMyPayments } from "@/lib/api/paymentsApi";

// 3.7 Consumer Account & Billing Log
export default function ConsumerAccountPage() {
  const user = useUserStore((s) => s.user);
  const { data: payments, isLoading } = useMyPayments(user?.userId);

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
              <Field label="Name" value={user?.name ?? "—"} />
              <Field label="Email" value={user?.email ?? "—"} />
              <Field label="Role" value={user?.role ?? "—"} />
            </div>
            <p className="text-xs text-ink/40 mt-4">
              Phone and delivery address aren't editable here yet — that's a good next
              addition once there's a profile-edit form.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h2 className="font-display text-lg mb-3">Billing history</h2>
            {isLoading && <p className="text-sm text-ink/50">Loading…</p>}
            {!isLoading && payments?.length === 0 && (
              <p className="text-sm text-ink/50">No payments yet.</p>
            )}
            <div className="bg-white rounded-card border border-ink/10 divide-y divide-ink/10">
              {payments?.map((t) => (
                <div key={t.id} className="flex items-center justify-between px-5 py-4 text-sm">
                  <div>
                    <p>{t.description}</p>
                    <p className="text-ink/40 text-xs">
                      {t.date} · {t.status}
                    </p>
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
