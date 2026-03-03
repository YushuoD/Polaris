"use client";

import { use } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/locale-context";

const programData: Record<string, { gallery: number }> = {
  farm: { gallery: 6 },
  wildlife: { gallery: 6 },
  education: { gallery: 4 },
  community: { gallery: 4 },
};

export default function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { t } = useLocale();
  const data = programData[slug];

  if (!data) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="font-serif text-3xl text-sand-900">Program not found</h1>
        <Link href="/programs" className="text-forest-600 mt-4 inline-block">
          Back to Programs
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 lg:pt-32">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 bg-forest-50 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-forest-100/50 to-transparent" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 text-sm text-forest-600 mb-6 hover:text-forest-500 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M13 8H3M7 4l-4 4 4 4" />
            </svg>
            All Programs
          </Link>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-forest-900 font-semibold">
            {t(`programs.${slug}.title`)}
          </h1>
          <p className="mt-6 text-lg text-sand-600 max-w-2xl mx-auto leading-relaxed">
            {t(`programs.${slug}.desc`)}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="aspect-video rounded-3xl bg-sand-100 border-2 border-sand-200 flex items-center justify-center">
                <p className="text-sand-400 text-sm">FEATURED IMAGE PLACEHOLDER</p>
              </div>
            </div>
            <div>
              <h2 className="font-serif text-3xl text-sand-900 font-semibold mb-6">
                Overview
              </h2>
              <div className="prose prose-sand">
                <p className="text-sand-500 leading-relaxed mb-4">
                  {t(`programs.${slug}.desc`)}
                </p>
                <p className="text-sand-500 leading-relaxed">
                  This section will contain detailed information about the program, including its
                  history, current initiatives, measurable impact, and how visitors and volunteers
                  can get involved.
                </p>
              </div>
            </div>
          </div>

          {/* Gallery Grid */}
          <div className="mt-20">
            <h3 className="font-serif text-2xl text-sand-900 font-semibold mb-8">
              Gallery
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Array.from({ length: data.gallery }).map((_, i) => (
                <div
                  key={i}
                  className={`rounded-2xl bg-sand-100 border-2 border-sand-200 flex items-center justify-center ${
                    i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-video"
                  }`}
                >
                  <p className="text-sand-400 text-xs">PHOTO {i + 1}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
