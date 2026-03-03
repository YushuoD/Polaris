"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/locale-context";
import { locales, localeNames, Locale } from "@/lib/i18n";

export function Header() {
  const { locale, setLocale, t } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/", label: t("nav.home") },
    { href: "/about", label: t("nav.about") },
    { href: "/programs", label: t("nav.programs") },
    { href: "/media", label: t("nav.media") },
    { href: "/donate", label: t("nav.donate") },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${
                scrolled
                  ? "bg-forest-600 text-white"
                  : "bg-white/20 text-white backdrop-blur-sm"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="w-5 h-5"
              >
                <path d="M12 3c-1.5 3-4 5-7 6 1 4 3 7 7 12 4-5 6-8 7-12-3-1-5.5-3-7-6z" />
                <path d="M12 8v7" />
                <path d="M9 12l3 3 3-3" />
              </svg>
            </div>
            <span
              className={`font-serif text-xl font-semibold tracking-tight transition-colors duration-300 ${
                scrolled ? "text-forest-800" : "text-white"
              }`}
            >
              The Foundation
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                  scrolled
                    ? "text-sand-700 hover:text-forest-700 hover:bg-forest-50"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Side */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Language Switcher */}
            <div className="flex items-center rounded-full overflow-hidden border border-white/20">
              {locales.map((loc) => (
                <button
                  key={loc}
                  onClick={() => setLocale(loc)}
                  className={`px-3 py-1.5 text-xs font-medium transition-all duration-300 ${
                    locale === loc
                      ? scrolled
                        ? "bg-forest-600 text-white"
                        : "bg-white text-forest-800"
                      : scrolled
                      ? "text-sand-600 hover:bg-sand-100"
                      : "text-white/70 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {localeNames[loc]}
                </button>
              ))}
            </div>

            <Link
              href="/login"
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                scrolled
                  ? "text-sand-700 hover:text-forest-700"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {t("nav.login")}
            </Link>
            <Link
              href="/donate"
              className={`px-5 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${
                scrolled
                  ? "bg-terracotta-500 text-white hover:bg-terracotta-600"
                  : "bg-white text-forest-800 hover:bg-white/90"
              }`}
            >
              {t("nav.donate")}
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              scrolled ? "text-sand-800" : "text-white"
            }`}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? "max-h-screen" : "max-h-0"
        }`}
      >
        <div className="bg-white/95 backdrop-blur-md border-t border-sand-200 px-6 py-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 text-sand-800 hover:text-forest-700 hover:bg-forest-50 rounded-xl font-medium transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <hr className="my-3 border-sand-200" />
          <div className="flex items-center gap-2 px-4 py-2">
            {locales.map((loc) => (
              <button
                key={loc}
                onClick={() => setLocale(loc)}
                className={`px-3 py-1.5 text-sm rounded-full font-medium transition-colors ${
                  locale === loc
                    ? "bg-forest-600 text-white"
                    : "text-sand-500 hover:bg-sand-100"
                }`}
              >
                {localeNames[loc]}
              </button>
            ))}
          </div>
          <div className="flex gap-3 px-4 py-2">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2.5 text-sm font-medium border border-sand-300 rounded-full text-sand-700 hover:bg-sand-100 transition-colors"
            >
              {t("nav.login")}
            </Link>
            <Link
              href="/donate"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2.5 text-sm font-semibold bg-terracotta-500 text-white rounded-full hover:bg-terracotta-600 transition-colors"
            >
              {t("nav.donate")}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
