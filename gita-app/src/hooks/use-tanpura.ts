"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type TanpuraState = "idle" | "playing";

interface TanpuraVoice {
  oscillator: OscillatorNode;
  gain: GainNode;
}

export function useTanpura() {
  const audioContextRef = useRef<AudioContext | null>(null);
  const voicesRef = useRef<TanpuraVoice[]>([]);
  const [state, setState] = useState<TanpuraState>("idle");

  const stop = useCallback(() => {
    voicesRef.current.forEach((voice) => {
      voice.gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContextRef.current!.currentTime + 0.8,
      );
      voice.oscillator.stop(audioContextRef.current!.currentTime + 1);
    });
    voicesRef.current = [];
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setState("idle");
  }, []);

  const start = useCallback(async () => {
    if (state === "playing") return;

    const context = new AudioContext();
    audioContextRef.current = context;
    const rootFrequency = 146.83; // D3 gives a gentle drone
    const ratios = [1, 1.5, 2, 3]; // fundamental + fifth + octave + twelfth

    voicesRef.current = ratios.map((ratio) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = rootFrequency * ratio;
      gain.gain.setValueAtTime(0, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(
        0.1 / ratio,
        context.currentTime + 1,
      );
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start();
      return { oscillator, gain };
    });

    setState("playing");
  }, [state]);

  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  return {
    state,
    start,
    stop,
  };
}
