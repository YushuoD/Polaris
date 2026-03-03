"use client";

import React from "react";
import Link from "next/link";
import { useLocale } from "@/lib/locale-context";

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className="bg-sand-900 text-sand-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-forest-600 text-white flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                  <path d="M12 3c-1.5 3-4 5-7 6 1 4 3 7 7 12 4-5 6-8 7-12-3-1-5.5-3-7-6z" />
                  <path d="M12 8v7" />
                  <path d="M9 12l3 3 3-3" />
                </svg>
              </div>
              <span className="font-serif text-xl font-semibold text-white">
                The Foundation
              </span>
            </div>
            <p className="text-sand-400 text-sm leading-relaxed">
              {t("footer.tagline")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              {t("footer.links")}
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/about", label: t("nav.about") },
                { href: "/programs", label: t("nav.programs") },
                { href: "/media", label: t("nav.media") },
                { href: "/donate", label: t("nav.donate") },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-sand-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              {t("footer.contact")}
            </h4>
            <ul className="space-y-3 text-sm text-sand-400">
              <li>info@thefoundation.org</li>
              <li>+1 (555) 123-4567</li>
              <li>
                1234 Meadow Lane
                <br />
                Countryside, CA 90000
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              {t("footer.follow")}
            </h4>
            <div className="flex gap-3">
              {["Instagram", "Facebook", "YouTube", "X"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full bg-sand-800 hover:bg-forest-600 text-sand-400 hover:text-white flex items-center justify-center text-xs font-bold transition-all duration-300"
                  aria-label={social}
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-sand-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-sand-500">
            &copy; {new Date().getFullYear()} The Foundation. {t("footer.rights")}
          </p>
          <p className="text-xs text-sand-600">{t("footer.nonprofit")}</p>
        </div>
      </div>
    </footer>
  );
}
