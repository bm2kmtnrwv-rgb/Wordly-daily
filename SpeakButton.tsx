import { Volume2 } from "lucide-react";

export function SpeakButton({ word }: { word: string }) {
  const speak = () => {
    if (!("speechSynthesis" in window)) return;
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-US";
    utterance.rate = 0.9;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  return (
    <button
      type="button"
      onClick={speak}
      aria-label={`"${word}" kelimesini dinle`}
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform hover:scale-105 active:scale-95"
    >
      <Volume2 className="size-5" aria-hidden="true" />
    </button>
  );
}
