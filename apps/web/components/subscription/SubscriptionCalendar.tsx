"use client";

import { useState } from "react";

export default function SubscriptionCalendar({ plan }: { plan: "daily" | "weekly" | "monthly" }) {
  const [startDate, setStartDate] = useState("");

  return (
    <div>
      <label className="block text-sm mb-1 text-ink/70">Start date</label>
      <input
        type="date"
        value={startDate}
        onChange={(e) => setStartDate(e.target.value)}
        className="w-full rounded-control border border-ink/15 px-3 py-2 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-primary"
      />
      <button className="w-full rounded-control bg-primary text-cream py-3 font-medium hover:opacity-90 transition-opacity">
        Confirm subscription
      </button>
    </div>
  );
}
