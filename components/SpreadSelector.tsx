"use client";

import { motion } from "framer-motion";

export interface SpreadOption {
  id: string;
  name: string;
  description: string;
  positions: string[];
}

interface SpreadSelectorProps {
  spreads: SpreadOption[];
  activeSpreadId: string;
  onSelect: (spreadId: string) => void;
}

export function SpreadSelector({ spreads, activeSpreadId, onSelect }: SpreadSelectorProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {spreads.map((spread) => {
        const isActive = spread.id === activeSpreadId;
        return (
          <motion.button
            key={spread.id}
            onClick={() => onSelect(spread.id)}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            className={`glass relative rounded-3xl border p-5 text-left transition ${
              isActive ? "border-accent/70 bg-accent/10" : "border-white/10"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-white/40">Spread</p>
                <h3 className="mt-1 font-heading text-xl tracking-[0.08em] text-white/85">
                  {spread.name}
                </h3>
              </div>
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50">
                {spread.positions.length} cards
              </span>
            </div>
            <p className="mt-4 text-sm text-white/65">{spread.description}</p>
          </motion.button>
        );
      })}
    </div>
  );
}
