import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import { LevelPicker } from "@/components/LevelPicker";
import { SpeakButton } from "@/components/SpeakButton";
import { WordStatus } from "@/components/WordStatus";
import { useDeck } from "@/hooks/use-deck";
import { useWords } from "@/hooks/use-words";
import { levelLabel, parseLevel, validateLevelSearch, type LevelFilter } from "@/lib/words";

const AUTO_STEP_MS = 4000;

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: validateLevelSearch,
  head: () => ({
    meta: [
      { title: "Kelime Defteri — İngilizce kelime kartları" },
      {
        name: "description",
        content:
          "Her dokunuşta yeni bir İngilizce kelime ve Türkçe anlamı. 6.000'den fazla kelime, üç seviye.",
      },
      { property: "og:title", content: "Kelime Defteri — İngilizce kelime kartları" },
      {
        property: "og:description",
        content: "Her dokunuşta yeni bir İngilizce kelime ve Türkçe anlamı.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CardsPage,
});

function CardsPage() {
  const { seviye } = Route.useSearch();
  const navigate = Route.useNavigate();
  const level = parseLevel(seviye);
  const words = useWords();
  const deck = useDeck(words.data, level);
  const { current, next } = deck;

  const [guessFirst, setGuessFirst] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [auto, setAuto] = useState(false);

  const currentWord = current?.en;
  useEffect(() => {
    setRevealed(false);
  }, [currentWord]);

  const meaningVisible = !guessFirst || revealed;

  // Auto mode: first reveals a hidden meaning, then moves on to the next word.
  useEffect(() => {
    if (!auto || !currentWord) return;
    const timer = window.setTimeout(() => {
      if (meaningVisible) next();
      else setRevealed(true);
    }, AUTO_STEP_MS);
    return () => window.clearTimeout(timer);
  }, [auto, currentWord, meaningVisible, next]);

  const setLevel = (value: LevelFilter) => {
    void navigate({ to: ".", search: value === "tum" ? {} : { seviye: value }, replace: true });
  };

  return (
    <div className="flex flex-col gap-5">
      <h1 className="sr-only">İngilizce kelime kartları</h1>
      <LevelPicker value={level} onChange={setLevel} />

      {!current ? (
        <WordStatus isError={words.isError} onRetry={() => void words.refetch()} />
      ) : (
        <article
          key={current.en}
          aria-live="polite"
          className="paper-card flex min-h-80 flex-col p-6 duration-300 animate-in fade-in slide-in-from-bottom-2"
        >
          <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <span>{current.pos}</span>
            <span>{levelLabel(current.level)}</span>
          </div>

          <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <p
              lang="en"
              data-testid="english-word"
              className="min-w-0 font-display text-5xl font-semibold leading-tight tracking-tight wrap-break-word"
            >
              {current.en}
            </p>
            <SpeakButton word={current.en} />
          </div>

          <div className="mt-6 flex flex-1 flex-col justify-end border-t-2 border-dashed border-border pt-5">
            {meaningVisible ? (
              <div data-testid="turkish-meaning">
                <p className="text-3xl font-bold text-primary">{current.tr[0]}</p>
                {current.tr.length > 1 && (
                  <p className="mt-1 text-lg text-muted-foreground">
                    {current.tr.slice(1).join(", ")}
                  </p>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="min-h-14 rounded-2xl border-2 border-dashed border-primary/50 text-lg font-semibold text-primary"
              >
                Türkçesini göster
              </button>
            )}
          </div>
        </article>
      )}

      <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
        <button
          type="button"
          onClick={deck.previous}
          disabled={!deck.canGoBack}
          aria-label="Önceki kelime"
          className="inline-flex size-14 items-center justify-center rounded-2xl border-2 border-foreground bg-card disabled:opacity-30"
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={next}
          disabled={!current}
          className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-primary px-6 text-lg font-bold text-primary-foreground transition-transform active:scale-[0.98] disabled:opacity-50"
        >
          Sonraki kelime
          <ArrowRight className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm font-semibold">
        <button
          type="button"
          aria-pressed={guessFirst}
          onClick={() => setGuessFirst((value) => !value)}
          className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-3 ${
            guessFirst ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground"
          }`}
        >
          {guessFirst ? (
            <EyeOff className="size-4 shrink-0" aria-hidden="true" />
          ) : (
            <Eye className="size-4 shrink-0" aria-hidden="true" />
          )}
          Önce tahmin et
        </button>
        <button
          type="button"
          aria-pressed={auto}
          onClick={() => setAuto((value) => !value)}
          className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-3 ${
            auto ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground"
          }`}
        >
          {auto ? (
            <Pause className="size-4 shrink-0" aria-hidden="true" />
          ) : (
            <Play className="size-4 shrink-0" aria-hidden="true" />
          )}
          {auto ? "Otomatiği durdur" : "Otomatik geç"}
        </button>
      </div>

      {deck.total > 0 && (
        <p className="text-center text-sm text-muted-foreground">
          Bu seviyede{" "}
          <strong className="text-foreground">{deck.total.toLocaleString("tr-TR")}</strong> kelime
          var · bu oturumda{" "}
          <strong className="text-foreground">{(deck.seen + 1).toLocaleString("tr-TR")}</strong>{" "}
          kelime gördün
        </p>
      )}
    </div>
  );
}
