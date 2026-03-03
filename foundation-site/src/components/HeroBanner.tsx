"use client";

import React from "react";
import Link from "next/link";
import { useLocale } from "@/lib/locale-context";

export function HeroBanner() {
  const { t } = useLocale();

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video Placeholder — dark gradient simulates a cinematic video */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-forest-900 via-forest-800 to-sand-900" />
        {/* Decorative animated elements to suggest nature footage */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-forest-400 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-sky-400 rounded-full blur-3xl animate-pulse [animation-delay:1s]" />
          <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-terracotta-400 rounded-full blur-3xl animate-pulse [animation-delay:2s]" />
        </div>
        {/* Placeholder label */}
        <div className="absolute top-8 right-8 z-10 bg-black/30 text-white/50 text-xs px-3 py-1.5 rounded-full backdrop-blur-sm">
          VIDEO PLACEHOLDER
        </div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-semibold max-w-4xl leading-tight tracking-tight">
          {t("hero.tagline")}
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-white/70 max-w-2xl leading-relaxed">
          {t("hero.subtitle")}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link
            href="/about"
            className="px-8 py-3.5 bg-white text-forest-800 font-semibold rounded-full hover:bg-white/90 transition-all duration-300 text-sm tracking-wide"
          >
            {t("hero.cta")}
          </Link>
          <Link
            href="/donate"
            className="px-8 py-3.5 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300 text-sm tracking-wide"
          >
            {t("hero.donate")}
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
          <span className="text-xs uppercase tracking-[0.2em]">Scroll</span>
          <div className="w-px h-8 bg-white/20 relative overflow-hidden">
            <div className="w-full h-3 bg-white/60 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
