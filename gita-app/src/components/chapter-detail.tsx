"use client";

import Image from "next/image";
import { CHAPTERS } from "@/lib/content";
import { useLanguage } from "./language-context";
import { NarrationControls } from "./narration-controls";

interface ChapterDetailProps {
  chapterNumber: number;
}

export function ChapterDetail({ chapterNumber }: ChapterDetailProps) {
  const { language } = useLanguage();
  const chapter = CHAPTERS.find((item) => item.number === chapterNumber)!;

  return (
    <article className="space-y-8">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-lg">
        <div className="relative h-64 w-full">
          <Image
            src={chapter.image}
            alt={chapter.summary[language]}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20" />
          <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-orange-200/80">
                Chapter {chapter.number}
              </p>
              <h1 className="mt-2 text-3xl font-semibold text-white">
                {chapter.summary[language]}
              </h1>
            </div>
          </div>
        </div>
        <div className="space-y-6 p-6">
          <p className="text-lg text-white/90">{chapter.summary[language]}</p>
          <NarrationControls text={chapter.summary[language]} />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {chapter.sections.map((section) => (
          <div
            key={section.id}
            className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 shadow-lg"
          >
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.25em] text-orange-300">
                {section.title[language]}
              </p>
              <p className="text-base font-semibold leading-relaxed text-white/90">
                {section.insight[language]}
              </p>
              <p className="text-sm text-white/70">
                {section.scenario[language]}
              </p>
            </div>
            <div className="mt-4">
              <NarrationControls
                text={`${section.title[language]}: ${section.insight[language]} ${section.scenario[language]}`}
              />
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
