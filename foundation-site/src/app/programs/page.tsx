"use client";

import Link from "next/link";
import { useLocale } from "@/lib/locale-context";

const programs = [
  { id: "farm", color: "forest", icon: "M6 26h20M8 26V16l8-8 8 8v10" },
  { id: "wildlife", color: "sky", icon: "M16 6c-3 0-6 2-7 5-2 0-4 2-4 4s2 4 4 4h14c2 0 4-2 4-4s-2-4-4-4c-1-3-4-5-7-5z" },
  { id: "education", color: "terracotta", icon: "M4 13l12-6 12 6-12 6-12-6z" },
  { id: "community", color: "sand", icon: "M16 10a4 4 0 100-8 4 4 0 000 8zM8 26c0-4.4 3.6-8 8-8s8 3.6 8 8" },
];

export default function ProgramsPage() {
  const { t } = useLocale();

  return (
    <div className="pt-24 lg:pt-32">
      <section className="relative py-20 lg:py-28 bg-sand-50">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-sand-900 font-semibold">
            {t("programs.title")}
          </h1>
          <p className="mt-6 text-lg text-sand-500 max-w-2xl mx-auto">
            {t("programs.subtitle")}
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {programs.map((prog) => (
              <Link
                key={prog.id}
                href={`/programs/${prog.id}`}
                className="group relative bg-sand-50 rounded-3xl border-2 border-sand-200 p-8 lg:p-10 hover:border-forest-300 hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-forest-50 rounded-full blur-3xl opacity-0 group-hover:opacity-60 transition-opacity duration-500 -translate-y-1/2 translate-x-1/3" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-forest-100 text-forest-600 flex items-center justify-center mb-6">
                    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
                      <path d={prog.icon} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="font-serif text-2xl text-sand-900 font-semibold mb-3">
                    {t(`programs.${prog.id}.title`)}
                  </h3>
                  <p className="text-sand-500 leading-relaxed mb-6">
                    {t(`programs.${prog.id}.desc`)}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-forest-600 group-hover:text-forest-500 transition-colors">
                    {t("programs.cta")}
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
