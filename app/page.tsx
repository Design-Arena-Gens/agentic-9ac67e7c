"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { tarotDeck, type TarotCard } from "@/data/cards";
import { SpreadSelector, type SpreadOption } from "@/components/SpreadSelector";
import { ReadingResult, type ReadingCard } from "@/components/ReadingResult";
import { DeckExplorer } from "@/components/DeckExplorer";
import { CardDetailDrawer } from "@/components/CardDetailDrawer";

const spreads: SpreadOption[] = [
  {
    id: "single-glimmer",
    name: "Luminous Focus",
    description: "A single card spotlight to illuminate the energy you are invited to embody today.",
    positions: ["Message of the Moment"]
  },
  {
    id: "triad-flow",
    name: "Triad Flow",
    description:
      "Past, present, and future braid together to reveal the momentum of your unfolding story.",
    positions: ["Roots (Past)", "Pulse (Present)", "Bloom (Future)"]
  },
  {
    id: "stellar-cross",
    name: "Stellar Cross",
    description:
      "A five-card cross spread to map the core theme, challenges, guidance, hidden influences, and potential.",
    positions: [
      "Core Frequency",
      "Crosswind (Challenge)",
      "Guiding Star",
      "Undercurrent",
      "Horizon"
    ]
  }
];

interface DetailState {
  card: TarotCard;
  isReversed: boolean;
  position?: string;
}

function drawSpread(selectedSpread: SpreadOption): ReadingCard[] {
  const deckCopy = [...tarotDeck];
  const drawn: ReadingCard[] = [];

  selectedSpread.positions.forEach((position) => {
    const randomIndex = Math.floor(Math.random() * deckCopy.length);
    const card = deckCopy.splice(randomIndex, 1)[0];
    const isReversed = Math.random() < 0.28;
    drawn.push({
      card,
      isReversed,
      position
    });
  });

  return drawn;
}

export default function Page() {
  const [activeSpreadId, setActiveSpreadId] = useState<string>(spreads[1]?.id ?? "single-glimmer");
  const [reading, setReading] = useState<ReadingCard[]>(() => drawSpread(spreads[1] ?? spreads[0]));
  const [detailCard, setDetailCard] = useState<DetailState | null>(null);
  const [journal, setJournal] = useState("");
  const [isReadingRefreshing, setIsReadingRefreshing] = useState(false);

  const activeSpread = useMemo(
    () => spreads.find((spread) => spread.id === activeSpreadId) ?? spreads[0],
    [activeSpreadId]
  );

  useEffect(() => {
    const storedJournal = window.localStorage.getItem("starwoven-journal");
    if (storedJournal) {
      setJournal(storedJournal);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("starwoven-journal", journal);
  }, [journal]);

  const handleDraw = () => {
    setIsReadingRefreshing(true);
    setTimeout(() => {
      setReading(drawSpread(activeSpread));
      setIsReadingRefreshing(false);
    }, 400);
  };

  useEffect(() => {
    setReading(drawSpread(activeSpread));
  }, [activeSpread]);

  const handleCardSelect = (entry: ReadingCard) => {
    setDetailCard({
      card: entry.card,
      isReversed: entry.isReversed,
      position: entry.position
    });
  };

  const handleDeckSelect = (card: TarotCard) => {
    setDetailCard({
      card,
      isReversed: false,
      position: "Deck Explorer"
    });
  };

  const dailyCard = useMemo(() => tarotDeck[Math.floor(Math.random() * tarotDeck.length)], []);

  return (
    <div className="relative min-h-screen overflow-hidden pb-24">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1 }}
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(183,148,244,0.35),transparent_55%),radial-gradient(circle_at_bottom,rgba(234,182,118,0.25),transparent_65%)]"
      />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pt-16 sm:px-10 lg:px-16">
        <header className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <motion.p
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-xs uppercase tracking-[0.6em] text-aurora/70"
            >
              Starwoven Tarot
            </motion.p>
            <motion.h1
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="mt-6 font-heading text-5xl leading-tight tracking-[0.04em] text-white/90 sm:text-6xl"
            >
              Where intuition, archetypes, and artistry converge in a luminous tarot studio.
            </motion.h1>
            <motion.p
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="mt-6 max-w-2xl text-base text-white/70 sm:text-lg"
            >
              Choose a spread, draw cards, and dive into immersive interpretations crafted to help
              you integrate insight. Explore the deck, journal reflections, and return each day for
              a new energetic compass.
            </motion.p>
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="mt-10 flex flex-wrap items-center gap-4 text-sm text-white/55"
            >
              <div className="rounded-full border border-white/15 bg-white/5 px-4 py-2">
                22 Major Arcana archetypes
              </div>
              <div className="rounded-full border border-white/15 bg-white/5 px-4 py-2">
                Guided spreads & journaling
              </div>
              <div className="rounded-full border border-white/15 bg-white/5 px-4 py-2">
                Animated experience
              </div>
            </motion.div>
          </div>
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="glass relative rounded-3xl border border-white/10 bg-white/5 p-8"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-white/40">Daily Beacon</p>
            <h2 className="mt-4 font-heading text-2xl tracking-[0.05em] text-white/85">
              {dailyCard.name}
            </h2>
            <p className="mt-2 text-sm text-white/65">{dailyCard.keywords.join(" • ")}</p>
            <p className="mt-6 text-sm text-white/70">{dailyCard.description}</p>
            <button
              onClick={() =>
                setDetailCard({ card: dailyCard, isReversed: false, position: "Daily Beacon" })
              }
              className="mt-6 inline-flex items-center justify-center rounded-full border border-accent/40 px-4 py-2 text-xs uppercase tracking-[0.35em] text-accent/80 transition hover:border-accent/70 hover:text-accent"
            >
              View Card Wisdom
            </button>
          </motion.div>
        </header>

        <section className="space-y-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/40">
                Choose your spread
              </p>
              <h2 className="mt-2 font-heading text-3xl tracking-[0.06em] text-white/85">
                Craft your reading ritual
              </h2>
            </div>
            <button
              onClick={handleDraw}
              className="flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-6 py-3 text-xs uppercase tracking-[0.35em] text-accent/90 transition hover:border-accent/60 hover:bg-accent/20"
            >
              {isReadingRefreshing ? "Shuffling..." : "Draw Fresh Cards"}
            </button>
          </div>
          <SpreadSelector
            spreads={spreads}
            activeSpreadId={activeSpreadId}
            onSelect={setActiveSpreadId}
          />
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-white/30">
                  Current Spread
                </p>
                <h3 className="mt-2 font-heading text-2xl tracking-[0.05em] text-white/80">
                  {activeSpread.name}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.35em] text-white/35">
                {activeSpread.positions.map((position) => (
                  <span
                    key={position}
                    className="rounded-full border border-white/10 px-3 py-1 text-white/45"
                  >
                    {position}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-8">
              <ReadingResult reading={reading} onSelectCard={handleCardSelect} />
            </div>
          </div>
        </section>

        <section className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="space-y-6">
            <div className="flex flex-col gap-3">
              <p className="text-xs uppercase tracking-[0.35em] text-white/40">
                Reflective journaling
              </p>
              <h2 className="font-heading text-3xl tracking-[0.06em] text-white/85">
                Anchor insights with words
              </h2>
              <p className="text-sm text-white/65">
                Let stream-of-consciousness reflections flow. This space saves locally in your
                browser so you can revisit impressions over time.
              </p>
            </div>
            <div className="glass rounded-3xl border border-white/10 bg-white/5 p-6">
              <textarea
                value={journal}
                onChange={(event) => setJournal(event.target.value)}
                placeholder="Begin writing about what the cards are illuminating for you..."
                rows={12}
                className="h-full w-full resize-none rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/80 focus:border-accent/50 focus:outline-none"
              />
              <div className="mt-3 flex items-center justify-between text-xs text-white/35">
                <span>{journal.trim().length} characters</span>
                <span>Stored locally • Private to you</span>
              </div>
            </div>
          </div>
          <div className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-white/40">Reading Prompts</p>
            <ul className="space-y-4 text-sm text-white/70">
              <li className="rounded-2xl bg-white/5 p-4">
                Observe where the cards mirror current emotions or situations. Which archetype feels
                most resonant, and why?
              </li>
              <li className="rounded-2xl bg-white/5 p-4">
                Consider the reversed or shadow meanings. What inner work or course correction do
                they invite?
              </li>
              <li className="rounded-2xl bg-white/5 p-4">
                What actionable step can you take today to align with the most empowering message
                from this spread?
              </li>
            </ul>
          </div>
        </section>

        <section className="space-y-8">
          <div className="flex flex-col gap-3">
            <p className="text-xs uppercase tracking-[0.35em] text-white/40">Deck explorer</p>
            <h2 className="font-heading text-3xl tracking-[0.06em] text-white/85">
              Meet the archetypes
            </h2>
            <p className="text-sm text-white/65">
              Browse the Major Arcana to deepen your understanding of each card. Click any archetype
              to open a detailed dossier with upright and reversed messages.
            </p>
          </div>
          <DeckExplorer cards={tarotDeck} onSelectCard={handleDeckSelect} />
        </section>
      </div>
      <CardDetailDrawer
        card={detailCard?.card ?? null}
        onClose={() => setDetailCard(null)}
        isReversed={detailCard?.isReversed ?? false}
        positionLabel={detailCard?.position}
      />
    </div>
  );
}
