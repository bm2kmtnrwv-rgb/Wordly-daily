import { LEVEL_OPTIONS, type LevelFilter } from "@/lib/words";

interface LevelPickerProps {
  value: LevelFilter;
  onChange: (level: LevelFilter) => void;
}

export function LevelPicker({ value, onChange }: LevelPickerProps) {
  return (
    <div role="group" aria-label="Seviye" className="flex gap-1.5 rounded-full bg-secondary p-1">
      {LEVEL_OPTIONS.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`min-h-10 flex-1 rounded-full px-3 text-sm font-semibold transition-colors ${
              active
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
