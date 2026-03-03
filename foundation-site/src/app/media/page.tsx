"use client";

import React, { useState } from "react";
import { useLocale } from "@/lib/locale-context";

type FilterType = "all" | "photos" | "videos" | "stories";

const mediaItems = [
  { type: "photos" as const, span: "col-span-2 row-span-2" },
  { type: "videos" as const, span: "" },
  { type: "photos" as const, span: "" },
  { type: "stories" as const, span: "" },
  { type: "photos" as const, span: "" },
  { type: "videos" as const, span: "col-span-2" },
  { type: "photos" as const, span: "" },
  { type: "stories" as const, span: "" },
  { type: "photos" as const, span: "" },
  { type: "photos" as const, span: "" },
  { type: "videos" as const, span: "" },
  { type: "photos" as const, span: "col-span-2" },
];

export default function MediaPage() {
  const { t } = useLocale();
  const [filter, setFilter] = useState<FilterType>("all");

  const filters: FilterType[] = ["all", "photos", "videos", "stories"];

  const filtered =
    filter === "all"
      ? mediaItems
      : mediaItems.filter((item) => item.type === filter);

  return (
    <div className="pt-24 lg:pt-32">
      <section className="relative py-20 lg:py-24 bg-sand-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-20 w-64 h-64 bg-forest-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-48 h-48 bg-terracotta-400 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-semibold">
            {t("media.title")}
          </h1>
          <p className="mt-6 text-lg text-sand-400 max-w-2xl mx-auto">
            {t("media.subtitle")}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Filters */}
          <div className="flex justify-center gap-2 mb-12">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                  filter === f
                    ? "bg-sand-900 text-white"
                    : "bg-sand-100 text-sand-600 hover:bg-sand-200"
                }`}
              >
                {t(`media.filter.${f}`)}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
            {filtered.map((item, i) => (
              <div
                key={i}
                className={`relative rounded-2xl bg-sand-100 border-2 border-sand-200 overflow-hidden group cursor-pointer hover:border-forest-300 transition-all duration-300 ${item.span}`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    {item.type === "videos" ? (
                      <div className="w-12 h-12 mx-auto rounded-full bg-white/80 flex items-center justify-center">
                        <svg className="w-5 h-5 text-sand-700 ml-0.5" viewBox="0 0 16 16" fill="currentColor">
                          <path d="M4 3l10 5-10 5V3z" />
                        </svg>
                      </div>
                    ) : item.type === "stories" ? (
                      <svg className="w-8 h-8 text-sand-300 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M4 6h16M4 10h12M4 14h16M4 18h8" />
                      </svg>
                    ) : (
                      <svg className="w-8 h-8 text-sand-300 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <rect x="3" y="3" width="18" height="18" rx="3" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <path d="M3 16l5-5 4 4 3-3 6 6" />
                      </svg>
                    )}
                    <p className="text-sand-400 text-xs mt-2 uppercase tracking-wider">
                      {item.type}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
