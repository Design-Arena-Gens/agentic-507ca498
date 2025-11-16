"use client";

import { CHAPTERS } from "@/lib/content";
import Image from "next/image";
import { useLanguage } from "./language-context";

interface ChapterNavigationProps {
  selectedChapter: number;
  onSelect: (chapterNumber: number) => void;
}

export function ChapterNavigation({
  selectedChapter,
  onSelect,
}: ChapterNavigationProps) {
  const { language } = useLanguage();
  return (
    <nav className="flex h-full flex-col gap-4 overflow-y-auto pr-2">
      {CHAPTERS.map((chapter) => {
        const active = chapter.number === selectedChapter;
        return (
          <button
            key={chapter.number}
            type="button"
            onClick={() => onSelect(chapter.number)}
            className={`group flex w-full items-center gap-3 rounded-2xl border px-3 py-2 text-left transition ${
              active
                ? "border-orange-400 bg-orange-400/10 shadow"
                : "border-white/10 hover:border-orange-200/80 hover:bg-white/10"
            }`}
          >
            <div className="relative h-14 w-16 overflow-hidden rounded-xl">
              <Image
                src={chapter.image}
                alt={chapter.summary[language]}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-orange-200/90">
                Chapter {chapter.number}
              </p>
              <p className="line-clamp-2 text-sm text-white/90">
                {chapter.summary[language]}
              </p>
            </div>
          </button>
        );
      })}
    </nav>
  );
}
