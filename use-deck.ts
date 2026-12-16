import { useCallback, useEffect, useState } from "react";

import { filterByLevel, shuffle, type LevelFilter, type Word } from "@/lib/words";

interface DeckState {
  deck: Word[];
  index: number;
  seen: number;
}

/** A shuffled deck for the chosen level: no word repeats until the whole deck was shown. */
export function useDeck(words: Word[] | undefined, level: LevelFilter) {
  const [state, setState] = useState<DeckState>({ deck: [], index: 0, seen: 0 });

  useEffect(() => {
    if (!words) return;
    setState((prev) => ({
      deck: shuffle(filterByLevel(words, level)),
      index: 0,
      seen: prev.seen,
    }));
  }, [words, level]);

  const next = useCallback(() => {
    setState((prev) =>
      prev.index + 1 >= prev.deck.length
        ? { deck: shuffle(prev.deck), index: 0, seen: prev.seen + 1 }
        : { ...prev, index: prev.index + 1, seen: prev.seen + 1 },
    );
  }, []);

  const previous = useCallback(() => {
    setState((prev) => (prev.index > 0 ? { ...prev, index: prev.index - 1 } : prev));
  }, []);

  return {
    current: state.deck[state.index],
    total: state.deck.length,
    seen: state.seen,
    canGoBack: state.index > 0,
    next,
    previous,
  };
}
