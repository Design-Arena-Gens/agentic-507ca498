"use client";

import { useMemo } from "react";
import { CHAPTERS } from "@/lib/content";
import { useLanguage } from "./language-context";

function dayOfYear(date: Date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff =
    date.getTime() -
    start.getTime() +
    (start.getTimezoneOffset() - date.getTimezoneOffset()) * 60 * 1000;
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function DailyQuote() {
  const { language } = useLanguage();
  const { chapter, quote } = useMemo(() => {
    const today = new Date();
    const index = dayOfYear(today) % CHAPTERS.length;
    const chapter = CHAPTERS[index];
    return {
      chapter,
      quote: chapter.quote[language],
    };
  }, [language]);

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-orange-200">
            Dawn Reflection
          </p>
          <p className="mt-1 text-sm text-white/80">
            {chapter.number}.{" "}
            <span className="font-medium text-white/90">
              {chapter.summary[language]}
            </span>
          </p>
        </div>
        <div className="hidden shrink-0 text-4xl text-orange-200 sm:block">
          ☀️
        </div>
      </div>
      <p className="mt-4 text-lg font-semibold text-white/95">{quote}</p>
    </div>
  );
}
