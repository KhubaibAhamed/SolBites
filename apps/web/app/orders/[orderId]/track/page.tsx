"use client";

import { motion } from "framer-motion";
import PortalTopBar from "@/components/shared/PortalTopBar";
import FadeIn from "@/components/shared/FadeIn";

// 3.6 Tracker / WebSocket Live Map
// Not yet wired to a real WebSocket — that lands with the delivery-network build
// (Stage 2 PRD "Later" scope). This is the UI shell + a simple animated placeholder
// so the flow is navigable end-to-end.
export default function OrderTrackerPage({ params }: { params: { orderId: string } }) {
  return (
    <div className="min-h-screen bg-cream">
      <PortalTopBar role="consumer" />
      <main className="max-w-xl mx-auto px-6 py-10">
        <FadeIn>
          <h1 className="font-display text-2xl mb-1">Tracking order #{params.orderId}</h1>
          <p className="text-ink/60 mb-6">Your rider is on the way.</p>

          <div className="relative bg-white rounded-card border border-ink/10 h-72 overflow-hidden">
            {/* Placeholder map grid */}
            <div className="absolute inset-0 bg-[linear-gradient(#00000008_1px,transparent_1px),linear-gradient(90deg,#00000008_1px,transparent_1px)] bg-[size:24px_24px]" />

            <motion.div
              className="absolute w-3 h-3 rounded-full bg-primary shadow-lg"
              style={{ left: "20%", top: "60%" }}
              animate={{ left: ["20%", "70%"], top: ["60%", "30%"] }}
              transition={{ duration: 6, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            />
            <div className="absolute w-3 h-3 rounded-full bg-secondary" style={{ left: "72%", top: "28%" }} />

            <span className="absolute bottom-3 left-3 text-xs text-ink/40">
              Live map — connects via WebSocket once the delivery network ships
            </span>
          </div>

          <p className="text-sm text-ink/60 mt-4">Estimated arrival: 18–24 minutes</p>
        </FadeIn>
      </main>
    </div>
  );
}
