"use client";

import React, { useState } from "react";
import { useLocale } from "@/lib/locale-context";

const amounts = [25, 50, 100, 250, 500, 1000];

export default function DonatePage() {
  const { t } = useLocale();
  const [selected, setSelected] = useState<number | null>(100);
  const [frequency, setFrequency] = useState<"monthly" | "once">("once");
  const [custom, setCustom] = useState("");

  return (
    <div className="pt-24 lg:pt-32">
      {/* Hero */}
      <section className="relative py-20 lg:py-24 bg-gradient-to-b from-forest-800 to-forest-900 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-20 w-64 h-64 bg-terracotta-400 rounded-full blur-3xl opacity-10" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-semibold">
            {t("donate.page.title")}
          </h1>
          <p className="mt-6 text-lg text-forest-200 max-w-2xl mx-auto">
            {t("donate.page.subtitle")}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-sand-50">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-3xl border border-sand-200 shadow-sm p-8 lg:p-10">
                {/* Frequency Toggle */}
                <div className="mb-8">
                  <label className="block text-sm font-semibold text-sand-800 mb-3">
                    {t("donate.page.frequency")}
                  </label>
                  <div className="flex bg-sand-100 rounded-full p-1">
                    <button
                      onClick={() => setFrequency("once")}
                      className={`flex-1 py-2.5 text-sm font-medium rounded-full transition-all ${
                        frequency === "once"
                          ? "bg-white text-forest-700 shadow-sm"
                          : "text-sand-500"
                      }`}
                    >
                      {t("donate.one_time")}
                    </button>
                    <button
                      onClick={() => setFrequency("monthly")}
                      className={`flex-1 py-2.5 text-sm font-medium rounded-full transition-all ${
                        frequency === "monthly"
                          ? "bg-white text-forest-700 shadow-sm"
                          : "text-sand-500"
                      }`}
                    >
                      {t("donate.monthly")}
                    </button>
                  </div>
                </div>

                {/* Amount Grid */}
                <div className="mb-8">
                  <label className="block text-sm font-semibold text-sand-800 mb-3">
                    {t("donate.page.amount")}
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {amounts.map((amt) => (
                      <button
                        key={amt}
                        onClick={() => {
                          setSelected(amt);
                          setCustom("");
                        }}
                        className={`py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                          selected === amt
                            ? "bg-forest-600 text-white shadow-md"
                            : "bg-sand-100 text-sand-700 hover:bg-sand-200"
                        }`}
                      >
                        ${amt}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3">
                    <input
                      type="text"
                      placeholder={t("donate.page.custom")}
                      value={custom}
                      onChange={(e) => {
                        setCustom(e.target.value);
                        setSelected(null);
                      }}
                      className="w-full px-4 py-3 bg-sand-50 border border-sand-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-400 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Payment placeholder */}
                <div className="mb-8 p-6 bg-sand-50 rounded-2xl border border-dashed border-sand-300 text-center">
                  <p className="text-sand-400 text-sm">
                    PAYMENT FORM PLACEHOLDER
                  </p>
                  <p className="text-sand-400 text-xs mt-1">
                    (Stripe / PayPal integration will go here)
                  </p>
                </div>

                <button className="w-full py-4 bg-terracotta-500 text-white font-semibold rounded-full hover:bg-terracotta-600 transition-all duration-300 shadow-lg text-sm tracking-wide">
                  {t("donate.page.submit")}
                </button>

                <p className="mt-4 text-center text-xs text-sand-400 flex items-center justify-center gap-1.5">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 1a4 4 0 00-4 4v3H3a1 1 0 00-1 1v5a1 1 0 001 1h10a1 1 0 001-1V9a1 1 0 00-1-1h-1V5a4 4 0 00-4-4zm2 7H6V5a2 2 0 114 0v3z" />
                  </svg>
                  {t("donate.page.secure")}
                </p>
              </div>
            </div>

            {/* Impact sidebar */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl border border-sand-200 shadow-sm p-8">
                <h3 className="font-serif text-xl text-sand-900 font-semibold mb-6">
                  {t("donate.page.impact.title")}
                </h3>
                <div className="space-y-5">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-forest-100 text-forest-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M3 8l4 4 6-6" />
                        </svg>
                      </div>
                      <p className="text-sand-600 text-sm leading-relaxed">
                        {t(`donate.page.impact.${i}`)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tax info */}
              <div className="mt-6 p-6 bg-forest-50 rounded-2xl border border-forest-100">
                <p className="text-sm text-forest-700 leading-relaxed">
                  The Foundation is a registered 501(c)(3) non-profit organization.
                  Your donation is tax-deductible to the full extent allowed by law.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
