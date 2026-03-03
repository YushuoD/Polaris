"use client";

import React from "react";
import Link from "next/link";
import { useLocale } from "@/lib/locale-context";

export function MissionSection() {
  const { t } = useLocale();

  return (
    <section className="relative py-24 lg:py-36 bg-white overflow-hidden">
      {/* Subtle organic shape decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-forest-100 rounded-full blur-3xl opacity-40 -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-sky-100 rounded-full blur-3xl opacity-30 translate-y-1/3 -translate-x-1/4" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Placeholder */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl bg-sand-100 border-2 border-sand-200 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-forest-200/40 to-sand-200/40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto rounded-full bg-forest-100 flex items-center justify-center mb-3">
                    <svg className="w-8 h-8 text-forest-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="3" y="3" width="18" height="18" rx="3" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <path d="M3 16l5-5 4 4 3-3 6 6" />
                    </svg>
                  </div>
                  <p className="text-sand-400 text-sm">IMAGE PLACEHOLDER</p>
                </div>
              </div>
            </div>
            {/* Floating accent */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-terracotta-100 rounded-2xl -z-10" />
          </div>

          {/* Content */}
          <div>
            <span className="inline-block text-sm font-semibold text-forest-600 uppercase tracking-[0.15em] mb-4">
              {t("mission.label")}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-sand-900 font-semibold leading-tight">
              {t("mission.title")}
            </h2>
            <p className="mt-6 text-sand-500 text-lg leading-relaxed">
              {t("mission.body")}
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 mt-8 text-forest-700 font-semibold hover:text-forest-600 transition-colors group"
            >
              {t("mission.cta")}
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
