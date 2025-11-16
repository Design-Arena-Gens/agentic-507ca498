"use client";

import { SUPPORTED_LANGUAGES } from "@/lib/content";
import { useLanguage } from "./language-context";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  return (
    <div className="flex flex-wrap gap-2">
      {SUPPORTED_LANGUAGES.map((option) => {
        const active = option.code === language;
        return (
          <button
            key={option.code}
            onClick={() => setLanguage(option.code)}
            className={`rounded-full border px-4 py-1 text-sm transition ${
              active
                ? "border-orange-400 bg-orange-400/10 text-orange-200 shadow-inner"
                : "border-white/20 hover:border-orange-200 hover:text-orange-200"
            }`}
            type="button"
          >
            <span className="font-semibold">{option.label}</span>
            <span className="ml-1 text-xs text-white/60">
              ({option.nativeLabel})
            </span>
          </button>
        );
      })}
    </div>
  );
}
