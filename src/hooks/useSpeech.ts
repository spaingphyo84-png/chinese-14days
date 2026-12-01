import { useCallback, useEffect, useRef, useState } from "react";
import {
  isSpeechSupported,
  playSequence,
  speak,
  stopSpeaking,
} from "../lib/speech";

export function useSpeech() {
  const [supported] = useState<boolean>(() => isSpeechSupported());
  const [speaking, setSpeaking] = useState(false);
  const [activeText, setActiveText] = useState<string | null>(null);
  const [activeLine, setActiveLine] = useState<number | null>(null);
  const cancelRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      cancelRef.current?.();
      stopSpeaking();
    };
  }, []);

  const stop = useCallback(() => {
    cancelRef.current?.();
    cancelRef.current = null;
    stopSpeaking();
    setSpeaking(false);
    setActiveText(null);
    setActiveLine(null);
  }, []);

  const speakText = useCallback(
    (text: string) => {
      if (!supported) return;
      stop();
      setActiveText(text);
      setSpeaking(true);
      speak(text, {
        onEnd: () => {
          setSpeaking(false);
          setActiveText(null);
        },
        onError: () => {
          setSpeaking(false);
          setActiveText(null);
        },
      });
    },
    [supported, stop],
  );

  const playLines = useCallback(
    (texts: string[]) => {
      if (!supported || texts.length === 0) return;
      stop();
      setSpeaking(true);
      cancelRef.current = playSequence(texts, {
        onLine: (index) => {
          setActiveLine(index);
          setActiveText(texts[index] ?? null);
        },
        onEnd: () => {
          setSpeaking(false);
          setActiveLine(null);
          setActiveText(null);
        },
        onError: () => {
          setSpeaking(false);
          setActiveLine(null);
          setActiveText(null);
        },
      });
    },
    [supported, stop],
  );

  return {
    supported,
    speaking,
    activeText,
    activeLine,
    speak: speakText,
    playLines,
    stop,
  };
}
