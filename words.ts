export type Level = "temel" | "orta" | "ileri";
export type LevelFilter = Level | "tum";

export interface Word {
  en: string;
  tr: string[];
  pos: string;
  level: Level;
}

/** Shape of one entry in public/words.json: [english, "tr1|tr2", word type, level index]. */
export type RawWord = [string, string, string, number];

const LEVELS: readonly Level[] = ["temel", "orta", "ileri"];

export const LEVEL_OPTIONS: readonly { value: LevelFilter; label: string }[] = [
  { value: "tum", label: "Tümü" },
  { value: "temel", label: "Temel" },
  { value: "orta", label: "Orta" },
  { value: "ileri", label: "İleri" },
];

export function levelLabel(level: LevelFilter): string {
  return LEVEL_OPTIONS.find((option) => option.value === level)?.label ?? "Tümü";
}

export function parseLevel(value: string | undefined): LevelFilter {
  return LEVELS.find((level) => level === value) ?? "tum";
}

export function parseWords(raw: readonly RawWord[]): Word[] {
  return raw.map(([en, tr, pos, level]) => ({
    en,
    tr: tr.split("|"),
    pos,
    level: LEVELS[level] ?? "ileri",
  }));
}

export function filterByLevel(words: readonly Word[], level: LevelFilter): Word[] {
  return level === "tum" ? [...words] : words.filter((word) => word.level === level);
}

/** Fisher–Yates shuffle; returns a new array holding every item exactly once. */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const a = result[i];
    const b = result[j];
    if (a !== undefined && b !== undefined) {
      result[i] = b;
      result[j] = a;
    }
  }
  return result;
}

/**
 * Four answer choices for a quiz question: the right word plus three others whose
 * first meaning differs from it and from each other, in random order.
 */
export function buildOptions(
  words: readonly Word[],
  answer: Word,
  random: () => number = Math.random,
): Word[] {
  const sameType = words.filter((word) => word.pos === answer.pos);
  const pool = sameType.length >= 40 ? sameType : words;
  const options: Word[] = [answer];
  const meanings = new Set(answer.tr);
  let attempts = 0;
  while (options.length < 4 && attempts < 500) {
    attempts++;
    const candidate = pool[Math.floor(random() * pool.length)];
    if (!candidate || candidate.en === answer.en) continue;
    if (candidate.tr.some((meaning) => meanings.has(meaning))) continue;
    candidate.tr.forEach((meaning) => meanings.add(meaning));
    options.push(candidate);
  }
  return shuffle(options, random);
}

/** validateSearch for routes that keep the chosen level in the URL as ?seviye=. */
export function validateLevelSearch(search: Record<string, unknown>): { seviye?: string } {
  const value = search["seviye"];
  return typeof value === "string" ? { seviye: value } : {};
}
