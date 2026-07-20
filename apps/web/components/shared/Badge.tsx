export default function Badge({ label }: { label: string }) {
  return (
    <span className="inline-block rounded-control bg-secondary text-cream text-xs px-2 py-0.5">
      {label}
    </span>
  );
}
