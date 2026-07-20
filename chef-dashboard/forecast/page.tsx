import PortalTopBar from "@/components/shared/PortalTopBar";
import PortalNav from "@/components/shared/PortalNav";
import FadeIn from "@/components/shared/FadeIn";

// 4.5 AI Inventory Predictor Console
// Phase 3 per the PRD — needs order history to be useful. This is the UI shell,
// pointed at ai-service once that's built (see ai-service/README.md).
export default function ForecastPage() {
  const ingredients = [
    { name: "Rice", urgency: "high" as const },
    { name: "Tomatoes", urgency: "medium" as const },
    { name: "Paneer", urgency: "low" as const },
    { name: "Coriander", urgency: "high" as const },
  ];

  const urgencyStyle: Record<string, string> = {
    high: "bg-primary/10 text-primary",
    medium: "bg-mustard/20 text-mustard",
    low: "bg-secondary/10 text-secondary",
  };

  return (
    <div className="min-h-screen bg-cream">
      <PortalTopBar role="chef" />
      <div className="flex flex-col md:flex-row px-6 md:px-12 py-8 gap-8">
        <PortalNav role="chef" />
        <main className="flex-1 max-w-2xl space-y-8">
          <FadeIn>
            <h1 className="font-display text-2xl mb-1">Tomorrow's forecast</h1>
            <p className="text-ink/60 text-sm">
              Available once you have enough order history for a reliable prediction.
            </p>
          </FadeIn>

          <FadeIn delay={0.1} className="bg-white rounded-card border border-ink/10 p-6">
            <p className="text-xs uppercase tracking-wide text-ink/50 mb-1">
              Predicted orders
            </p>
            <p className="font-display text-3xl">— </p>
            <p className="text-xs text-ink/40 mt-1">Not enough data yet</p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h2 className="font-display text-lg mb-3">Restock urgency</h2>
            <div className="bg-white rounded-card border border-ink/10 divide-y divide-ink/10">
              {ingredients.map((i) => (
                <div key={i.name} className="flex items-center justify-between px-5 py-4 text-sm">
                  <span>{i.name}</span>
                  <span className={`text-xs px-2.5 py-1 rounded-control capitalize ${urgencyStyle[i.urgency]}`}>
                    {i.urgency}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-xs text-ink/40 mt-2">
              Illustrative example — real predictions arrive once ai-service is connected.
            </p>
          </FadeIn>
        </main>
      </div>
    </div>
  );
}
