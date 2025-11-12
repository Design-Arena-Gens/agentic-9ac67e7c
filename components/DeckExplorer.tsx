"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { TarotCard } from "@/data/cards";
import { TarotCard as TarotCardDisplay } from "./TarotCard";

interface DeckExplorerProps {
  cards: TarotCard[];
  onSelectCard: (card: TarotCard) => void;
}

const filters = [
  { id: "all", label: "All Cards" },
  { id: "major", label: "Major Arcana" },
  { id: "fire", label: "Fire" },
  { id: "water", label: "Water" },
  { id: "air", label: "Air" },
  { id: "earth", label: "Earth" }
] as const;

export function DeckExplorer({ cards, onSelectCard }: DeckExplorerProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterId, setFilterId] = useState<(typeof filters)[number]["id"]>("all");

  const filteredCards = useMemo(() => {
    return cards.filter((card) => {
      const matchesSearch =
        card.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        card.keywords.some((keyword) =>
          keyword.toLowerCase().includes(searchTerm.toLowerCase())
        );

      if (!matchesSearch) return false;

      if (filterId === "all") return true;
      if (filterId === "major") {
        return card.arcana === "major";
      }

      return card.element === filterId;
    });
  }, [cards, filterId, searchTerm]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <input
            type="text"
            placeholder="Search for a card or keyword..."
            className="glass h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-white/80 placeholder:text-white/30 focus:border-accent/60 focus:outline-none"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setFilterId(filter.id)}
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.35em] transition ${
                filter.id === filterId
                  ? "border-accent/70 bg-accent/20 text-accent/90"
                  : "border-white/10 bg-white/5 text-white/60 hover:border-accent/40 hover:text-white/80"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence mode="popLayout">
        <motion.div
          key={`${filterId}-${searchTerm}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {filteredCards.map((card, index) => (
            <TarotCardDisplay
              key={card.id}
              card={card}
              index={index}
              positionLabel="Explore"
              onSelect={() => onSelectCard(card)}
            />
          ))}
          {filteredCards.length === 0 && (
            <div className="col-span-full rounded-3xl border border-white/10 bg-white/5 p-10 text-center text-sm text-white/60">
              No cards match that search. Adjust filters or explore the full deck.
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
