"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CustomRequestModal({
  chefId,
  onClose,
}: {
  chefId: string;
  onClose: () => void;
}) {
  const [description, setDescription] = useState("");

  const submit = () => {
    // POST to order-service custom-request endpoint; price set later by chef (dynamic pricing)
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-ink/40 flex items-center justify-center p-6 z-50"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-white rounded-card p-6 w-full max-w-sm"
          onClick={(e) => e.stopPropagation()}
        >
          <h3 className="font-display text-lg mb-3">Request a custom dish</h3>
          <textarea
            placeholder="Describe the dish you'd like…"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-control border border-ink/15 px-3 py-2 text-sm h-24 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <p className="text-xs text-ink/50 mt-2 mb-4">Price to be confirmed by the chef.</p>
          <div className="flex gap-2">
            <button
              onClick={submit}
              className="flex-1 rounded-control bg-primary text-cream py-2 text-sm font-medium"
            >
              Send request
            </button>
            <button
              onClick={onClose}
              className="flex-1 rounded-control bg-ink/5 py-2 text-sm"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
