import Link from "next/link";

// Top bar used only on the subscription wizard steps (Parameters, Diet,
// Chefs, Schedule, Checkout), matching the provided mockups: brand logo +
// "Subscription" label on the left, "Save Progress" + a round avatar with
// the user's initials on the right. Distinct from the shared PortalTopBar
// (which is used elsewhere in the app for portal/dashboard pages and shows
// "Consumer mode / Sign out" instead).
export default function WizardTopBar({ initials = "SM" }: { initials?: string }) {
  return (
    <header className="flex items-center justify-between px-6 md:px-12 py-5 border-b border-ink/10 bg-white/60">
      <div className="flex items-center gap-3">
        <Link href="/" className="font-literata font-bold text-primary text-xl">
          SolBites
        </Link>
        <span className="w-px h-4 bg-ink/15" />
        <span className="text-sm text-ink/50">Subscription</span>
      </div>
      <div className="flex items-center gap-5">
        <button
          type="button"
          className="text-sm text-ink/60 hover:text-ink transition-colors"
        >
          Save Progress
        </button>
        <span className="w-9 h-9 rounded-full bg-mustard/30 text-primary text-xs font-semibold flex items-center justify-center">
          {initials}
        </span>
      </div>
    </header>
  );
}
