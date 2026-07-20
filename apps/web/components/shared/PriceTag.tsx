export default function PriceTag({ fromPrice }: { fromPrice: number }) {
  return <span>₹{fromPrice.toFixed(2)}</span>;
}
