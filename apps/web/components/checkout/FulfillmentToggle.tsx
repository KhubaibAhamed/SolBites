export type FulfillmentType = "SELF_PICKUP" | "DELIVERY";

export default function FulfillmentToggle({
  value,
  onChange,
}: {
  value: FulfillmentType;
  onChange: (value: FulfillmentType) => void;
}) {
  return (
    <section>
      <h2 className="font-display text-lg mb-3">Fulfillment</h2>
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => onChange("SELF_PICKUP")}
          className={`rounded-control border-2 p-3 text-left text-sm transition-colors ${
            value === "SELF_PICKUP" ? "border-primary bg-primary/5" : "border-ink/10"
          }`}
        >
          <p className="font-medium">Self-pickup</p>
          <p className="text-ink/50 text-xs mt-0.5">Free</p>
        </button>
        <button
          onClick={() => onChange("DELIVERY")}
          className={`rounded-control border-2 p-3 text-left text-sm transition-colors ${
            value === "DELIVERY" ? "border-primary bg-primary/5" : "border-ink/10"
          }`}
        >
          <p className="font-medium">Delivery</p>
          <p className="text-ink/50 text-xs mt-0.5">Fee calculated at checkout</p>
        </button>
      </div>
    </section>
  );
}
