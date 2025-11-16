"use client";

import { useNarration } from "@/hooks/use-narration";
import { useLanguage } from "./language-context";

interface NarrationControlsProps {
  text: string;
}

export function NarrationControls({ text }: NarrationControlsProps) {
  const { language } = useLanguage();
  const { status, speak, pause, resume, stop, hasSupport } =
    useNarration(language);

  if (!hasSupport) {
    return (
      <p className="text-xs text-white/60">
        Audio narration is unavailable in this browser.
      </p>
    );
  }

  const isPlaying = status === "playing";
  const isPaused = status === "paused";

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => speak(text)}
        className="rounded-full border border-orange-300/60 px-3 py-1 text-xs uppercase tracking-wide text-orange-100 transition hover:border-orange-200 hover:bg-orange-200/10"
      >
        {status === "idle" ? "Play Narration" : "Restart"}
      </button>
      <button
        type="button"
        onClick={isPlaying ? pause : resume}
        className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/80 transition hover:border-white/40 hover:text-white"
        disabled={status === "idle"}
      >
        {isPlaying ? "Pause" : "Resume"}
      </button>
      <button
        type="button"
        onClick={stop}
        className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60 transition hover:border-rose-300 hover:text-rose-200"
        disabled={status === "idle"}
      >
        Stop
      </button>
    </div>
  );
}
