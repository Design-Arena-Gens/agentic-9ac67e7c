"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { TarotCard } from "@/data/cards";

interface CardDetailDrawerProps {
  card: TarotCard | null;
  onClose: () => void;
  isReversed: boolean;
  positionLabel?: string;
}

export function CardDetailDrawer({
  card,
  onClose,
  isReversed,
  positionLabel
}: CardDetailDrawerProps) {
  return (
    <AnimatePresence>
      {card ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-end bg-black/60 backdrop-blur-sm lg:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: "spring", stiffness: 230, damping: 28 }}
            className="glass relative mx-auto mb-0 w-full max-w-3xl rounded-t-3xl border-accent/20 bg-midnight/95 p-8 shadow-2xl lg:rounded-3xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full bg-white/5 px-3 py-1 text-sm text-white/60 transition hover:bg-white/10 hover:text-white"
            >
              Close
            </button>
            <div className="grid gap-10 lg:grid-cols-[200px_1fr]">
              <div className="glass flex h-[300px] w-full items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/2 p-6">
                <div className="text-center">
                  <p className="mb-2 text-xs uppercase tracking-[0.35em] text-accent/60">
                    {card.arcana}
                  </p>
                  <h3 className="font-heading text-3xl tracking-[0.08em] text-white/90">
                    {card.name}
                  </h3>
                  <p className="mt-2 text-sm text-white/60">{card.keywords.join(" • ")}</p>
                  <p className="mt-4 text-xs uppercase tracking-[0.35em] text-white/30">
                    {positionLabel ?? "Card Insight"}
                  </p>
                </div>
              </div>
              <div className="space-y-6 text-sm text-white/80">
                <div>
                  <h4 className="font-heading text-lg uppercase tracking-[0.35em] text-white/50">
                    Essence
                  </h4>
                  <p className="mt-2 leading-relaxed text-white/70">{card.description}</p>
                </div>
                <div className="grid gap-4 lg:grid-cols-2">
                  <div>
                    <h4 className="font-heading text-base uppercase tracking-[0.35em] text-aurora/70">
                      Upright
                    </h4>
                    <ul className="mt-2 space-y-2 text-sm text-white/70">
                      {card.upright.map((message) => (
                        <li key={message} className="rounded-lg bg-white/5 p-3">
                          {message}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-heading text-base uppercase tracking-[0.35em] text-accent/70">
                      Reversed
                    </h4>
                    <ul className="mt-2 space-y-2 text-sm text-white/70">
                      {card.reversed.map((message) => (
                        <li key={message} className="rounded-lg bg-white/5 p-3">
                          {message}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="grid gap-4 lg:grid-cols-3">
                  <div className="rounded-xl bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.35em] text-white/40">
                      Element
                    </p>
                    <p className="mt-1 text-sm capitalize text-white/80">{card.element}</p>
                  </div>
                  <div className="rounded-xl bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.35em] text-white/40">
                      Numerology
                    </p>
                    <p className="mt-1 text-sm text-white/80">{card.numerology}</p>
                  </div>
                  <div className="rounded-xl bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.35em] text-white/40">
                      Affirmation
                    </p>
                    <p className="mt-1 text-sm text-white/80">{card.affirmation}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-heading text-base uppercase tracking-[0.35em] text-white/45">
                    Imagery
                  </h4>
                  <p className="mt-2 text-sm text-white/70">{card.imagery}</p>
                </div>
              </div>
            </div>
            {isReversed && (
              <div className="mt-8 rounded-2xl border border-accent/40 bg-accent/10 p-6 text-sm text-accent/90">
                <p className="text-xs uppercase tracking-[0.35em] text-accent/60">
                  Reversed Note
                </p>
                <p className="mt-2">
                  This card surfaced reversed. Allow its introspective tones to guide reflection—an
                  invitation to explore the shadow side or internal blocks.
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
