"use client";

import { useTanpura } from "@/hooks/use-tanpura";
import { useEffect, useState } from "react";

export function TanpuraToggle() {
  const { state, start, stop } = useTanpura();
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const unlock = () => {
      if (!hasInteracted) {
        setHasInteracted(true);
      }
    };
    window.addEventListener("click", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      window.removeEventListener("click", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [hasInteracted]);

  const isPlaying = state === "playing";
  return (
    <button
      type="button"
      onClick={() => {
        if (!hasInteracted) {
          setHasInteracted(true);
        }
        if (isPlaying) {
          stop();
        } else {
          void start();
        }
      }}
      className={`rounded-full border px-4 py-2 text-sm transition ${
        isPlaying
          ? "border-emerald-400 bg-emerald-500/10 text-emerald-100"
          : "border-white/20 text-white/80 hover:border-emerald-300 hover:text-emerald-200"
      }`}
    >
      {isPlaying ? "Pause Tambura Drone" : "Play Tambura Drone"}
    </button>
  );
}
