import PriceTag from "@/components/shared/PriceTag";
import type { CartItem } from "@/lib/store/cartStore";

export default function OrderSummary({ items }: { items: CartItem[] }) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section>
      <h2 className="font-display text-lg mb-3">Your order</h2>
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.menuItemId} className="flex justify-between text-sm">
            <span>{item.name} × {item.quantity}</span>
            <PriceTag fromPrice={item.price * item.quantity} />
          </div>
        ))}
      </div>
      <div className="flex justify-between font-medium mt-3 pt-3 border-t border-ink/10">
        <span>Subtotal</span>
        <PriceTag fromPrice={subtotal} />
      </div>
    </section>
  );
}
