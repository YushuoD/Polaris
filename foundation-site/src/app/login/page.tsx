"use client";

import React from "react";
import Link from "next/link";
import { useLocale } from "@/lib/locale-context";

export default function LoginPage() {
  const { t } = useLocale();

  return (
    <div className="pt-24 lg:pt-32 pb-20 min-h-screen bg-sand-50 flex items-center justify-center">
      <div className="w-full max-w-md mx-auto px-6">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-full bg-forest-600 text-white flex items-center justify-center mx-auto mb-5">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
              <path d="M12 3c-1.5 3-4 5-7 6 1 4 3 7 7 12 4-5 6-8 7-12-3-1-5.5-3-7-6z" />
              <path d="M12 8v7" />
              <path d="M9 12l3 3 3-3" />
            </svg>
          </div>
          <h1 className="font-serif text-3xl text-sand-900 font-semibold">
            {t("login.title")}
          </h1>
          <p className="mt-2 text-sand-500">{t("login.subtitle")}</p>
        </div>

        <div className="bg-white rounded-3xl border border-sand-200 shadow-sm p-8">
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-sand-700 mb-1.5">
                {t("login.email")}
              </label>
              <input
                type="email"
                className="w-full px-4 py-3 bg-sand-50 border border-sand-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-400 focus:border-transparent transition-all"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-sand-700 mb-1.5">
                {t("login.password")}
              </label>
              <input
                type="password"
                className="w-full px-4 py-3 bg-sand-50 border border-sand-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-400 focus:border-transparent transition-all"
                placeholder="••••••••"
              />
            </div>
            <div className="text-right">
              <a href="#" className="text-sm text-forest-600 hover:text-forest-500 transition-colors">
                {t("login.forgot")}
              </a>
            </div>
            <button className="w-full py-3.5 bg-forest-600 text-white font-semibold rounded-full hover:bg-forest-700 transition-all duration-300 text-sm">
              {t("login.submit")}
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-sand-500">
          {t("login.no_account")}{" "}
          <Link href="/signup" className="text-forest-600 font-medium hover:text-forest-500 transition-colors">
            {t("login.signup_link")}
          </Link>
        </p>
      </div>
    </div>
  );
}
