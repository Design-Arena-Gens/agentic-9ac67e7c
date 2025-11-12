"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { TarotCard } from "@/data/cards";
import { TarotCard as TarotCardDisplay } from "./TarotCard";

export interface ReadingCard {
  card: TarotCard;
  isReversed: boolean;
  position: string;
}

interface ReadingResultProps {
  reading: ReadingCard[];
  onSelectCard: (card: ReadingCard) => void;
}

export function ReadingResult({ reading, onSelectCard }: ReadingResultProps) {
  return (
    <AnimatePresence mode="popLayout">
      <motion.div
        key={reading.map((item) => item.card.id).join("-")}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.25 }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {reading.map((entry, index) => (
          <motion.div
            key={entry.card.id}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06, duration: 0.4, type: "spring", stiffness: 160 }}
            className="flex flex-col items-center gap-4"
          >
            <TarotCardDisplay
              card={entry.card}
              index={index}
              positionLabel={entry.position}
              onSelect={() => onSelectCard(entry)}
              isHighlighted={entry.isReversed}
            />
            <div className="w-full rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
              <p className="text-xs uppercase tracking-[0.35em] text-white/30">
                {entry.position}
              </p>
              <p className="mt-2 font-heading text-lg tracking-[0.08em] text-white/75">
                {entry.card.name}
              </p>
              <p className="mt-2 text-sm text-white/60">
                {entry.isReversed
                  ? entry.card.reversed[0]
                  : entry.card.upright[0]}
              </p>
              {entry.isReversed && (
                <p className="mt-3 text-xs uppercase tracking-[0.25em] text-accent/70">
                  Reversed Insight
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
