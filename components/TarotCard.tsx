"use client";

import { motion } from "framer-motion";
import type { TarotCard } from "@/data/cards";

interface TarotCardProps {
  card: TarotCard;
  index?: number;
  positionLabel?: string;
  onSelect?: (card: TarotCard) => void;
  isHighlighted?: boolean;
}

export function TarotCard({
  card,
  index,
  positionLabel,
  onSelect,
  isHighlighted
}: TarotCardProps) {
  return (
    <motion.button
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect?.(card)}
      className="glass relative flex h-[280px] w-[180px] flex-col justify-between rounded-3xl p-4 text-left shadow-xl transition-colors hover:border-accent/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <div className="flex items-center justify-between text-sm uppercase tracking-[0.25em] text-accent/70">
        <span>{card.arcana}</span>
        {typeof index === "number" && (
          <span className="text-xs font-semibold text-aurora/80">#{index + 1}</span>
        )}
      </div>
      <div className="mt-4 space-y-2">
        <p className="text-xs uppercase tracking-[0.4em] text-aurora/60">{card.suit}</p>
        <h3 className="font-heading text-2xl font-semibold tracking-[0.08em] text-white/90">
          {card.name}
        </h3>
        <p className="text-sm text-white/70">{card.keywords.join(" • ")}</p>
      </div>
      <div className="mt-auto">
        {positionLabel && (
          <p className="text-xs uppercase tracking-[0.25em] text-white/40">
            {positionLabel}
          </p>
        )}
        <p className="mt-3 text-xs text-white/50">{card.numerology}</p>
      </div>
      {isHighlighted && (
        <motion.div
          layoutId="card-highlight"
          className="absolute inset-0 rounded-3xl border border-accent/30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      )}
    </motion.button>
  );
}
