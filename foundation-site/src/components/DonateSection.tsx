"use client";

import React from "react";
import Link from "next/link";
import { useLocale } from "@/lib/locale-context";

export function DonateSection() {
  const { t } = useLocale();

  return (
    <section className="relative py-24 lg:py-32 bg-forest-800 overflow-hidden">
      {/* Organic decorations */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-10 right-20 w-64 h-64 bg-forest-600 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-10 left-20 w-48 h-48 bg-terracotta-400 rounded-full blur-3xl opacity-15" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <span className="inline-block text-sm font-semibold text-forest-300 uppercase tracking-[0.15em] mb-4">
          {t("donate.label")}
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-semibold leading-tight">
          {t("donate.title")}
        </h2>
        <p className="mt-6 text-forest-200 text-lg max-w-2xl mx-auto leading-relaxed">
          {t("donate.body")}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/donate"
            className="px-8 py-3.5 bg-terracotta-500 text-white font-semibold rounded-full hover:bg-terracotta-400 transition-all duration-300 text-sm tracking-wide shadow-lg"
          >
            {t("donate.cta")}
          </Link>
          <Link
            href="/donate"
            className="px-8 py-3.5 border-2 border-forest-500 text-forest-200 font-semibold rounded-full hover:bg-forest-700 transition-all duration-300 text-sm tracking-wide"
          >
            {t("donate.monthly")}
          </Link>
        </div>
      </div>
    </section>
  );
}
