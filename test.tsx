import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { LevelPicker } from "@/components/LevelPicker";
import { SpeakButton } from "@/components/SpeakButton";
import { WordStatus } from "@/components/WordStatus";
import { useDeck } from "@/hooks/use-deck";
import { useWords } from "@/hooks/use-words";
import { buildOptions, parseLevel, validateLevelSearch, type LevelFilter } from "@/lib/words";

export const Route = createFileRoute("/test")({
  validateSearch: validateLevelSearch,
  head: () => ({
    meta: [
      { title: "Kelime testi — Kelime Defteri" },
      {
        name: "description",
        content: "İngilizce kelimenin Türkçe anlamını dört seçenek arasından bul, puanını takip et.",
      },
      { property: "og:title", content: "Kelime testi — Kelime Defteri" },
      {
        property: "og:description",
        content: "İngilizce kelimenin Türkçe anlamını dört seçenek arasından bul.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: QuizPage,
});

function QuizPage() {
  const { seviye } = Route.useSearch();
  const navigate = Route.useNavigate();
  const level = parseLevel(seviye);
  const words = useWords();
  const { current, next } = useDeck(words.data, level);

  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState({ correct: 0, answered: 0 });

  // Options are drawn in the browser only: there is no current word during server rendering.
  const options = useMemo(
    () => (words.data && current ? buildOptions(words.data, current) : []),
    [words.data, current],
  );

  const currentWord = current?.en;
  useEffect(() => {
    setPicked(null);
  }, [currentWord]);

  const setLevel = (value: LevelFilter) => {
    void navigate({ to: ".", search: value === "tum" ? {} : { seviye: value }, replace: true });
  };

  const choose = (word: string) => {
    if (picked || !current) return;
    setPicked(word);
    setScore((prev) => ({
      correct: prev.correct + (word === current.en ? 1 : 0),
      answered: prev.answered + 1,
    }));
  };

  return (
    <div className="flex flex-col gap-5">
      <h1 className="sr-only">İngilizce kelime testi</h1>
      <LevelPicker value={level} onChange={setLevel} />

      {!current ? (
        <WordStatus isError={words.isError} onRetry={() => void words.refetch()} />
      ) : (
        <>
          <article key={current.en} className="paper-card p-6 duration-300 animate-in fade-in">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Bu kelimenin Türkçesi hangisi?
            </p>
            <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
              <p
                lang="en"
                data-testid="english-word"
                className="min-w-0 font-display text-5xl font-semibold leading-tight tracking-tight wrap-break-word"
              >
                {current.en}
              </p>
              <SpeakButton word={current.en} />
            </div>
          </article>

          <ul className="flex flex-col gap-3">
            {options.map((option) => {
              const isAnswer = option.en === current.en;
              const isPicked = picked === option.en;
              const state = !picked
                ? "idle"
                : isAnswer
                  ? "right"
                  : isPicked
                    ? "wrong"
                    : "faded";
              const tone = {
                idle: "border-foreground bg-card",
                right: "border-success bg-success text-success-foreground",
                wrong: "border-destructive bg-destructive text-destructive-foreground",
                faded: "border-border bg-card opacity-50",
              }[state];
              return (
                <li key={option.en}>
                  <button
                    type="button"
                    data-testid="option"
                    data-answer={isAnswer}
                    disabled={picked !== null}
                    onClick={() => choose(option.en)}
                    className={`grid min-h-14 w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-lg font-semibold transition-colors ${tone}`}
                  >
                    <span className="min-w-0">{option.tr[0]}</span>
                    {state === "right" && <Check className="size-5 shrink-0" aria-label="Doğru" />}
                    {state === "wrong" && <X className="size-5 shrink-0" aria-label="Yanlış" />}
                  </button>
                </li>
              );
            })}
          </ul>

          <div aria-live="polite" className="min-h-14">
            {picked && (
              <button
                type="button"
                onClick={next}
                className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 text-lg font-bold text-primary-foreground"
              >
                {picked === current.en ? "Doğru! Sonraki soru" : "Sonraki soru"}
                <ArrowRight className="size-5" aria-hidden="true" />
              </button>
            )}
          </div>
        </>
      )}

      <p data-testid="score" className="text-center text-sm text-muted-foreground">
        Puan: <strong className="text-foreground">{score.correct}</strong> / {score.answered}
      </p>
    </div>
  );
}
