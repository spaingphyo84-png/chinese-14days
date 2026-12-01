import { Volume2 } from "lucide-react";
import { isSpeechSupported, speak } from "../../lib/speech";
import { useLocale } from "../../context/LocaleContext";
import { cn } from "../../lib/cn";

interface SpeakButtonProps {
  text: string;
  className?: string;
  compact?: boolean;
}

export function SpeakButton({ text, className, compact }: SpeakButtonProps) {
  const { dict } = useLocale();
  const supported = isSpeechSupported();

  return (
    <button
      type="button"
      disabled={!supported}
      onClick={(event) => {
        event.stopPropagation();
        speak(text);
      }}
      aria-label={`${dict.lesson.play}: ${text}`}
      title={supported ? dict.lesson.play : dict.lesson.play}
      className={cn(
        "inline-flex items-center justify-center rounded-lg border border-line bg-surface text-muted transition hover:border-primary/40 hover:text-primary disabled:cursor-not-allowed disabled:opacity-40",
        compact ? "h-7 w-7" : "h-9 w-9",
        className,
      )}
    >
      <Volume2 className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} aria-hidden="true" />
    </button>
  );
}
