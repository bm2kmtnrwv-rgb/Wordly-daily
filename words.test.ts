import { describe, expect, it } from "vitest";

import { buildOptions, filterByLevel, parseWords, shuffle, type RawWord } from "@/lib/words";

const raw: RawWord[] = Array.from({ length: 60 }, (_, i) => [
  `word${i}`,
  i % 10 === 0 ? "ortak" : `anlam${i}|ek${i}`,
  i % 2 === 0 ? "isim" : "fiil",
  i % 3,
]);
const words = parseWords(raw);

describe("word deck", () => {
  it("shows every word once before any word repeats", () => {
    const deck = shuffle(words);
    expect(deck).toHaveLength(words.length);
    expect(new Set(deck.map((w) => w.en)).size).toBe(words.length);
  });

  it("keeps only the chosen level", () => {
    const basic = filterByLevel(words, "temel");
    expect(basic).toHaveLength(20);
    expect(basic.every((w) => w.level === "temel")).toBe(true);
    expect(filterByLevel(words, "tum")).toHaveLength(60);
  });
});

describe("quiz options", () => {
  it("offers four different words including the right one, with no shared meaning", () => {
    for (const answer of words) {
      const options = buildOptions(words, answer);
      expect(options).toHaveLength(4);
      expect(options).toContain(answer);
      expect(new Set(options.map((o) => o.en)).size).toBe(4);
      const meanings = options.flatMap((o) => o.tr);
      expect(new Set(meanings).size).toBe(meanings.length);
    }
  });
});
