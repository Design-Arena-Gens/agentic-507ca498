"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SUPPORTED_LANGUAGES, type SupportedLanguage } from "@/lib/content";

type NarrationStatus = "idle" | "playing" | "paused";

export function useNarration(language: SupportedLanguage) {
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [status, setStatus] = useState<NarrationStatus>("idle");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;

    const populateVoices = () => {
      const systemVoices = window.speechSynthesis.getVoices();
      setVoices(systemVoices);
    };

    populateVoices();
    window.speechSynthesis.addEventListener("voiceschanged", populateVoices);
    return () => {
      window.speechSynthesis.removeEventListener(
        "voiceschanged",
        populateVoices,
      );
    };
  }, []);

  const preferredVoice = useMemo(() => {
    if (!voices.length) return undefined;
    const hint = SUPPORTED_LANGUAGES.find((item) => item.code === language)
      ?.voiceHint;
    if (!hint) return voices[0];
    return (
      voices.find((voice) =>
        voice.lang.toLowerCase().startsWith(hint.toLowerCase()),
      ) ??
      voices.find((voice) =>
        voice.lang.toLowerCase().includes(hint.toLowerCase()),
      ) ??
      voices[0]
    );
  }, [language, voices]);

  const stop = useCallback(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    utteranceRef.current = null;
    setStatus("idle");
  }, []);

  const speak = useCallback(
    (text: string) => {
      if (typeof window === "undefined" || !window.speechSynthesis) return;
      if (!text.trim()) return;

      stop();

      const utterance = new SpeechSynthesisUtterance(text);
      if (preferredVoice) utterance.voice = preferredVoice;
      utterance.lang = preferredVoice?.lang ?? language;
      utterance.rate = 0.95;
      utterance.pitch = 1;
      utterance.onend = () => setStatus("idle");
      utterance.onerror = () => setStatus("idle");
      utterance.onpause = () => setStatus("paused");
      utterance.onresume = () => setStatus("playing");
      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
      setStatus("playing");
    },
    [language, preferredVoice, stop],
  );

  const pause = useCallback(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
      setStatus("paused");
    }
  }, []);

  const resume = useCallback(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setStatus("playing");
    }
  }, []);

  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  return {
    status,
    speak,
    pause,
    resume,
    stop,
    hasSupport:
      typeof window !== "undefined" && Boolean(window.speechSynthesis),
  };
}
