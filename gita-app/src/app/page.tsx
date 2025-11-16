'use client';

import { useState } from "react";
import { LanguageProvider } from "@/components/language-context";
import { LanguageSwitcher } from "@/components/language-switcher";
import { TanpuraToggle } from "@/components/tanpura-toggle";
import { DailyQuote } from "@/components/daily-quote";
import { ChapterNavigation } from "@/components/chapter-navigation";
import { ChapterDetail } from "@/components/chapter-detail";
import { CHAPTERS } from "@/lib/content";

function Experience() {
  const [selectedChapter, setSelectedChapter] = useState<number>(
    CHAPTERS[0].number,
  );

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-neutral-900 via-slate-900 to-black text-white">
      <div className="absolute inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1475178278683-8f199e949446?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-fixed bg-center opacity-25" />
      <main className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-6 py-12 lg:px-10">
        <header className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-black/40 p-8 shadow-2xl backdrop-blur">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-orange-200/80">
                Bhagavad Gita Companion
              </p>
              <h1 className="mt-2 text-3xl font-semibold md:text-4xl">
                A Multilingual Journey into Wisdom, Compassion, and Action
              </h1>
              <p className="mt-4 max-w-3xl text-base text-white/80">
                Explore each chapter with approachable summaries, real-life
                scenarios, and guided narration. Move beyond religious
                boundaries into the universal literature of courage, ethics, and
                mindful living.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 self-end md:self-center">
              <TanpuraToggle />
              <p className="text-xs text-white/60">
                A soft tambura drone to hold your reflection. Toggle anytime.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <LanguageSwitcher />
            <div className="flex-1">
              <DailyQuote />
            </div>
          </div>
        </header>

        <div className="grid flex-1 gap-8 lg:grid-cols-[minmax(260px,320px)_1fr]">
          <aside className="rounded-3xl border border-white/10 bg-black/35 p-4 shadow-lg backdrop-blur">
            <h2 className="px-2 text-xs uppercase tracking-[0.3em] text-orange-200/80">
              Chapters
            </h2>
            <div className="mt-4 h-[70vh] pr-1">
              <ChapterNavigation
                selectedChapter={selectedChapter}
                onSelect={setSelectedChapter}
              />
            </div>
          </aside>
          <section className="rounded-3xl border border-white/10 bg-black/40 p-6 shadow-2xl backdrop-blur">
            <ChapterDetail chapterNumber={selectedChapter} />
          </section>
        </div>
      </main>
      <footer className="px-6 pb-8 text-center text-xs text-white/40">
        Crafted as a literary appreciation of the Bhagavad Gita—inviting calm,
        clarity, and compassionate action each day.
      </footer>
    </div>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <Experience />
    </LanguageProvider>
  );
}
