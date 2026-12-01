export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function pickChineseVoice(
  voices: SpeechSynthesisVoice[],
): SpeechSynthesisVoice | null {
  return (
    voices.find((v) => v.lang.toLowerCase() === "zh-cn") ??
    voices.find((v) => v.lang.toLowerCase().startsWith("zh")) ??
    null
  );
}

export function getVoices(): SpeechSynthesisVoice[] {
  if (!isSpeechSupported()) return [];
  return window.speechSynthesis.getVoices();
}

export interface SpeakOptions {
  rate?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

export function speak(text: string, options: SpeakOptions = {}): void {
  if (!isSpeechSupported() || !text.trim()) {
    options.onError?.();
    return;
  }
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  utterance.rate = options.rate ?? 0.9;
  utterance.pitch = 1;
  const voice = pickChineseVoice(getVoices());
  if (voice) utterance.voice = voice;

  utterance.onstart = () => options.onStart?.();
  utterance.onend = () => options.onEnd?.();
  utterance.onerror = () => options.onError?.();

  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking(): void {
  if (isSpeechSupported()) window.speechSynthesis.cancel();
}

/**
 * Speak lines in order. Returns a cancel function.
 * `onLine` is called with the index of the line that is starting.
 */
export function playSequence(
  texts: string[],
  handlers: {
    onLine?: (index: number) => void;
    onEnd?: () => void;
    onError?: () => void;
  } = {},
): () => void {
  if (!isSpeechSupported() || texts.length === 0) {
    handlers.onError?.();
    return () => undefined;
  }

  window.speechSynthesis.cancel();
  let cancelled = false;

  const speakAt = (i: number) => {
    if (cancelled || i >= texts.length) {
      if (!cancelled) handlers.onEnd?.();
      return;
    }
    handlers.onLine?.(i);

    const utterance = new SpeechSynthesisUtterance(texts[i]);
    utterance.lang = "zh-CN";
    utterance.rate = 0.85;
    utterance.pitch = 1;
    const voice = pickChineseVoice(getVoices());
    if (voice) utterance.voice = voice;
    utterance.onend = () => {
      if (cancelled) return;
      window.setTimeout(() => speakAt(i + 1), 350);
    };
    utterance.onerror = () => {
      if (!cancelled) handlers.onError?.();
    };
    window.speechSynthesis.speak(utterance);
  };

  speakAt(0);

  return () => {
    cancelled = true;
    window.speechSynthesis.cancel();
  };
}
