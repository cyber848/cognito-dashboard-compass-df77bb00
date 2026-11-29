import { useMemo, useState } from "react";
import type { Flashcard, Subject } from "../data/revision-data";
import { getAllFlashcards, getFlashcardsByModule, getModules } from "../data/revision-data";

const SPEC = {
  physics: { name: "A-Level Physics", code: "7408" },
  chemistry: { name: "A-Level Chemistry", code: "7405" },
} as const;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i]!;
    a[i] = a[j]!;
    a[j] = tmp;
  }
  return a;
}

type Phase = "select" | "study" | "results";

export function FlashcardDeck({ subject }: { subject: Subject }) {
  const MODULE_LIST = useMemo(() => getModules(subject), [subject]);
  const [phase, setPhase] = useState<Phase>("select");
  const [selectedModule, setSelectedModule] = useState<string | null>(null);
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [unknown, setUnknown] = useState(0);
  const [shuffled, setShuffled] = useState(false);

  const moduleCardCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const m of MODULE_LIST) {
      counts[m] = getFlashcardsByModule(subject, m).length;
    }
    return counts;
  }, [subject, MODULE_LIST]);

  function startDeck(module: string, doShuffle: boolean) {
    const fc = module === "__all__" ? getAllFlashcards(subject) : getFlashcardsByModule(subject, module);
    setSelectedModule(module);
    setCards(doShuffle ? shuffle(fc) : fc);
    setCurrentIndex(0);
    setIsFlipped(false);
    setKnown(0);
    setUnknown(0);
    setShuffled(doShuffle);
    setPhase("study");
  }

  function flipCard() {
    setIsFlipped(f => !f);
  }

  function nextCard(ratedKnown: boolean) {
    if (ratedKnown) setKnown(k => k + 1);
    else setUnknown(u => u + 1);
    if (currentIndex + 1 < cards.length) {
      setCurrentIndex(i => i + 1);
      setIsFlipped(false);
    } else {
      setPhase("results");
    }
  }

  function prevCard() {
    if (currentIndex > 0) {
      setCurrentIndex(i => i - 1);
      setIsFlipped(false);
    }
  }

  function restart() {
    startDeck(selectedModule ?? "__all__", shuffled);
  }

  function backToSelect() {
    setPhase("select");
    setSelectedModule(null);
  }

  if (phase === "select") {
    return (
      <div className="px-6 pb-6 md:px-0 md:pb-4 md:pt-5 pt-4">
        <div className="px-6 pb-6 md:px-0 lg:pb-9" data-seo-extended="true">
          <div className="rounded-md border-2 border-border-paper-default bg-surface-paper-raised px-7 py-4 shadow-paper max-tablet:px-6">
            <div className="text-2 font-medium leading-[1.65] text-text-ink-secondary">
              <p className="mb-3 last:mb-0">Use flashcards to memorise the key facts for {SPEC[subject].name} AQA ({SPEC[subject].code}). Flip each card to reveal the answer, then rate how well you knew it.</p>
            </div>
          </div>
        </div>
        <div className="px-6 md:px-0">
          <h2 className="text-2xl font-bold text-text-brand-bold mb-4">Choose a module to study</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <button
              onClick={() => startDeck("__all__", false)}
              className="group rounded-lg border-2 border-border-paper-subtle bg-surface-paper-raised p-5 text-left shadow-paper transition-all hover:border-[var(--course-border)] hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-text-brand-bold text-lg">All Modules</span>
                <span className="rounded-full bg-overlay-black-default px-2.5 py-1 text-xs font-semibold text-text-brand-bold">{getAllFlashcards(subject).length} cards</span>
              </div>
              <p className="mt-2 text-sm text-text-ink-secondary">Study every flashcard across the whole specification.</p>
            </button>
            {MODULE_LIST.map(mod => {
              const count = moduleCardCounts[mod] ?? 0;
              const modNum = mod.match(/Module (\d+)/)?.[1] ?? "";
              const modName = mod.replace(/^Module \d+ - /, "");
              return (
                <button
                  key={mod}
                  onClick={() => startDeck(mod, false)}
                  className="group rounded-lg border-2 border-border-paper-subtle bg-surface-paper-raised p-5 text-left shadow-paper transition-all hover:border-[var(--course-border)] hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-text-brand-bold text-lg">
                      {modNum && <span className="text-text-ink-tertiary">Module {modNum}</span>}
                    </span>
                    <span className="rounded-full bg-overlay-black-default px-2.5 py-1 text-xs font-semibold text-text-brand-bold">{count} cards</span>
                  </div>
                  <p className="mt-1 font-semibold text-text-ink-primary">{modName}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (phase === "results") {
    const total = cards.length;
    const pct = total > 0 ? Math.round((known / total) * 100) : 0;
    return (
      <div className="px-6 pb-6 md:px-0 md:pt-5">
        <div className="mx-auto max-w-2xl">
          <div className="rounded-xl border-2 border-border-paper-default bg-surface-paper-raised p-8 shadow-paper text-center">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-blue-100">
              <span className="text-4xl font-bold" style={{ color: "#2563eb" }}>{pct}%</span>
            </div>
            <h2 className="mt-4 text-2xl font-bold text-text-brand-bold">Deck complete!</h2>
            <p className="mt-2 text-text-ink-secondary">
              You knew <span className="font-bold text-green-600">{known}</span> and needed to review <span className="font-bold text-amber-600">{unknown}</span> out of <span className="font-bold text-text-ink-primary">{total}</span> cards.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                onClick={restart}
                className="inline-flex h-11 items-center justify-center rounded-[10px] border-2 border-border-ink-bold bg-surface-paper-raised px-6 font-bold text-text-ink-primary shadow-[0_3px_0_0_var(--color-elevated-button-shadow)] transition-colors hover:bg-white"
              >
                Study again
              </button>
              <button
                onClick={() => startDeck(selectedModule ?? "__all__", true)}
                className="inline-flex h-11 items-center justify-center rounded-[10px] px-6 font-bold text-text-brand-bold transition-colors hover:bg-overlay-black-subtle"
              >
                Shuffle & study
              </button>
              <button
                onClick={backToSelect}
                className="inline-flex h-11 items-center justify-center rounded-[10px] px-6 font-bold text-text-brand-bold transition-colors hover:bg-overlay-black-subtle"
              >
                Choose another module
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const card = cards[currentIndex];
  if (!card) return null;
  const progress = ((currentIndex) / cards.length) * 100;

  return (
    <div className="px-6 pb-6 md:px-0 md:pt-5">
      <div className="mx-auto max-w-3xl">
        <div className="mb-4 flex items-center justify-between">
          <button onClick={backToSelect} className="text-sm font-semibold text-text-ink-secondary hover:text-text-ink-primary">
            ← Back to modules
          </button>
          <span className="text-sm font-semibold text-text-ink-secondary">
            Card {currentIndex + 1} of {cards.length}
          </span>
        </div>

        <div className="mb-6 h-2 overflow-hidden rounded-full bg-surface-paper-sunken">
          <div
            className="h-full rounded-full bg-surface-brand-bold transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div
          className="relative mx-auto h-72 w-full cursor-pointer select-none md:h-80"
          style={{ perspective: "1000px" }}
          onClick={flipCard}
        >
          <div
            className="relative h-full w-full transition-transform duration-500"
            style={{
              transformStyle: "preserve-3d",
              transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
            }}
          >
            <div
              className="absolute inset-0 flex items-center justify-center rounded-xl border-2 border-border-paper-default bg-surface-paper-raised p-8 shadow-paper"
              style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
            >
              <div className="text-center">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-text-ink-tertiary">{card.module}</p>
                <p className="text-xl font-bold text-text-ink-primary md:text-2xl">{card.front}</p>
                <p className="mt-4 text-sm text-text-ink-tertiary">Click to flip</p>
              </div>
            </div>
            <div
              className="absolute inset-0 flex items-center justify-center rounded-xl border-2 p-8 shadow-paper"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                backgroundColor: "hsl(283.5 65% 97%)",
                borderColor: "hsl(283.5 65% 80%)",
              }}
            >
              <div className="text-center">
                <p className="text-lg text-text-ink-primary md:text-xl">{card.back}</p>
                <p className="mt-4 text-sm text-text-ink-tertiary">Click to flip back</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <button
            onClick={prevCard}
            disabled={currentIndex === 0}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border-2 border-border-paper-subtle px-4 font-bold text-text-ink-secondary transition-colors hover:bg-overlay-black-subtle disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>
            Previous
          </button>

          <div className="flex gap-3">
            <button
              onClick={() => nextCard(false)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border-2 border-amber-400 bg-amber-50 px-5 font-bold text-amber-700 transition-colors hover:bg-amber-100"
            >
              Need review
            </button>
            <button
              onClick={() => nextCard(true)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border-2 border-green-500 bg-green-50 px-5 font-bold text-green-700 transition-colors hover:bg-green-100"
            >
              I knew it
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-4 text-sm text-text-ink-secondary">
          <span>Known: <span className="font-bold text-green-600">{known}</span></span>
          <span>·</span>
          <span>To review: <span className="font-bold text-amber-600">{unknown}</span></span>
        </div>
      </div>
    </div>
  );
}
