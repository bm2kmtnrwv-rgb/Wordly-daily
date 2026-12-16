export function WordStatus({ isError, onRetry }: { isError: boolean; onRetry: () => void }) {
  if (isError) {
    return (
      <div className="paper-card flex min-h-80 flex-col items-center justify-center gap-4 p-8 text-center">
        <p className="text-muted-foreground">Kelimeler yüklenemedi.</p>
        <button
          type="button"
          onClick={onRetry}
          className="min-h-11 rounded-full bg-primary px-6 font-semibold text-primary-foreground"
        >
          Tekrar dene
        </button>
      </div>
    );
  }
  return (
    <div className="paper-card flex min-h-80 items-center justify-center p-8">
      <p className="text-muted-foreground">Kelimeler hazırlanıyor…</p>
    </div>
  );
}
