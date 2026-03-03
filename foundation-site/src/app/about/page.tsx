"use client";

import { useLocale } from "@/lib/locale-context";

export default function AboutPage() {
  const { t } = useLocale();

  return (
    <div className="pt-24 lg:pt-32">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 bg-forest-50 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-forest-100/50 to-transparent" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-forest-900 font-semibold">
            {t("about.title")}
          </h1>
          <p className="mt-6 text-lg text-sand-600 max-w-2xl mx-auto leading-relaxed">
            {t("about.intro")}
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="aspect-[4/3] rounded-3xl bg-sand-100 border-2 border-sand-200 flex items-center justify-center">
              <p className="text-sand-400 text-sm">IMAGE PLACEHOLDER</p>
            </div>
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl text-sand-900 font-semibold">
                {t("about.history.title")}
              </h2>
              <p className="mt-6 text-sand-500 text-lg leading-relaxed">
                {t("about.history.body")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-sand-50">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl text-sand-900 font-semibold mb-12">
            {t("about.values.title")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="p-8 bg-white rounded-2xl border border-sand-200 hover:border-forest-300 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-forest-100 text-forest-600 flex items-center justify-center mx-auto mb-4 font-serif text-xl font-bold">
                  {i}
                </div>
                <p className="text-sand-700 font-medium text-lg">
                  {t(`about.values.${i}`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl text-sand-900 font-semibold mb-4">
            {t("about.team.title")}
          </h2>
          <p className="text-sand-500 text-lg mb-12 max-w-2xl mx-auto">
            {t("about.team.body")}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
            {["Director", "Head Farmer", "Ecologist", "Educator", "Community Lead", "Volunteer Coord.", "Marketing", "Operations"].map(
              (role, i) => (
                <div key={i} className="group">
                  <div className="aspect-square rounded-2xl bg-sand-100 border-2 border-sand-200 flex items-center justify-center mb-3 group-hover:border-forest-300 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-sand-200" />
                  </div>
                  <p className="font-medium text-sand-800 text-sm">Team Member</p>
                  <p className="text-sand-400 text-xs">{role}</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
