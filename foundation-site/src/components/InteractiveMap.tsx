"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/locale-context";

interface MapLocation {
  id: string;
  x: number;
  y: number;
  nameKey: string;
  descKey: string;
  href: string;
  icon: React.ReactNode;
}

const locations: Omit<MapLocation, "nameKey" | "descKey">[] = [
  {
    id: "farm",
    x: 22,
    y: 45,
    href: "/programs/farm",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
        <path d="M6 26h20M8 26V16l8-8 8 8v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 26v-6h8v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 16l12-12 12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "wildlife",
    x: 72,
    y: 30,
    href: "/programs/wildlife",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
        <path d="M16 6c-3 0-6 2-7 5-2 0-4 2-4 4s2 4 4 4h14c2 0 4-2 4-4s-2-4-4-4c-1-3-4-5-7-5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M10 22v4M16 19v7M22 22v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "education",
    x: 45,
    y: 65,
    href: "/programs/education",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
        <path d="M4 13l12-6 12 6-12 6-12-6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M8 15v6c0 2 4 4 8 4s8-2 8-4v-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M28 13v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "community",
    x: 75,
    y: 70,
    href: "/programs/community",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
        <circle cx="16" cy="10" r="4" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 26c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="6" cy="14" r="3" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="26" cy="14" r="3" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
];

export function InteractiveMap() {
  const { t } = useLocale();
  const [activeId, setActiveId] = useState<string | null>(null);

  const mapLocations: MapLocation[] = locations.map((loc) => ({
    ...loc,
    nameKey: `map.${loc.id}.name`,
    descKey: `map.${loc.id}.desc`,
  }));

  return (
    <section className="relative bg-sand-100 py-20 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-sand-900 font-semibold">
            {t("map.title")}
          </h2>
          <p className="mt-4 text-sand-500 text-lg max-w-xl mx-auto">
            {t("map.subtitle")}
          </p>
        </div>

        {/* Map Container */}
        <div className="relative max-w-5xl mx-auto">
          {/* Hand-drawn style background */}
          <div className="relative aspect-[16/10] bg-sand-50 rounded-3xl border-2 border-sand-200 overflow-hidden shadow-lg">
            {/* Hand-drawn landscape SVG */}
            <svg
              viewBox="0 0 1000 625"
              fill="none"
              className="absolute inset-0 w-full h-full"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Sky gradient */}
              <defs>
                <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#dceef6" />
                  <stop offset="100%" stopColor="#f0f5f1" />
                </linearGradient>
                <linearGradient id="groundGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#dce8de" />
                  <stop offset="100%" stopColor="#e8e0d4" />
                </linearGradient>
              </defs>

              <rect width="1000" height="625" fill="url(#skyGrad)" />

              {/* Rolling hills */}
              <path
                d="M0 350 Q150 280 300 330 Q450 380 550 310 Q650 240 800 290 Q900 330 1000 300 L1000 625 L0 625Z"
                fill="url(#groundGrad)"
                stroke="#b8d1bd"
                strokeWidth="2"
                strokeDasharray="8 4"
              />
              <path
                d="M0 400 Q200 350 400 390 Q500 420 600 380 Q750 330 900 370 Q950 390 1000 380 L1000 625 L0 625Z"
                fill="#dce8de"
                opacity="0.6"
              />
              <path
                d="M0 450 Q100 430 250 460 Q400 490 550 450 Q700 410 850 440 Q950 460 1000 450 L1000 625 L0 625Z"
                fill="#e8e0d4"
                opacity="0.5"
              />

              {/* Clouds */}
              <ellipse cx="150" cy="80" rx="60" ry="20" fill="white" opacity="0.5" />
              <ellipse cx="170" cy="75" rx="40" ry="15" fill="white" opacity="0.5" />
              <ellipse cx="700" cy="100" rx="70" ry="22" fill="white" opacity="0.4" />
              <ellipse cx="730" cy="95" rx="45" ry="16" fill="white" opacity="0.4" />

              {/* Sun */}
              <circle cx="850" cy="80" r="35" fill="#f5ccb0" opacity="0.6" />
              <circle cx="850" cy="80" r="25" fill="#eeab80" opacity="0.4" />

              {/* Hand-drawn trees */}
              {[120, 180, 350, 420, 580, 640, 800, 870].map((x, i) => (
                <g key={i}>
                  <line
                    x1={x}
                    y1={320 + (i % 3) * 20}
                    x2={x}
                    y2={350 + (i % 3) * 20}
                    stroke="#71614b"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <ellipse
                    cx={x}
                    cy={310 + (i % 3) * 20}
                    rx={12 + (i % 2) * 5}
                    ry={15 + (i % 2) * 5}
                    fill="#5f9a6a"
                    opacity={0.6 + (i % 3) * 0.1}
                  />
                </g>
              ))}

              {/* Hand-drawn path/trail */}
              <path
                d="M100 500 Q200 480 300 490 Q400 500 500 480 Q600 460 700 470 Q800 480 900 460"
                fill="none"
                stroke="#d4c8b5"
                strokeWidth="3"
                strokeDasharray="12 6"
                strokeLinecap="round"
              />

              {/* Pond near wildlife area */}
              <ellipse cx="720" cy="240" rx="40" ry="18" fill="#87c4df" opacity="0.4" />
              <ellipse cx="720" cy="238" rx="30" ry="12" fill="#b8dced" opacity="0.3" />

              {/* Fence lines near farm */}
              <path
                d="M120 380 L280 370"
                stroke="#bfad96"
                strokeWidth="1.5"
                strokeDasharray="4 8"
              />

              {/* Small birds */}
              <path d="M400 120 Q405 115 410 120" stroke="#5a4e3d" strokeWidth="1" fill="none" />
              <path d="M420 110 Q425 105 430 110" stroke="#5a4e3d" strokeWidth="1" fill="none" />
              <path d="M600 90 Q605 85 610 90" stroke="#5a4e3d" strokeWidth="1" fill="none" />
            </svg>

            {/* Location Markers */}
            {mapLocations.map((loc) => (
              <div
                key={loc.id}
                className="absolute group"
                style={{
                  left: `${loc.x}%`,
                  top: `${loc.y}%`,
                  transform: "translate(-50%, -50%)",
                }}
                onMouseEnter={() => setActiveId(loc.id)}
                onMouseLeave={() => setActiveId(null)}
              >
                {/* Ping animation */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className={`w-14 h-14 rounded-full transition-all duration-500 ${
                      activeId === loc.id
                        ? "bg-forest-400/30 scale-150"
                        : "bg-forest-400/10 scale-100 animate-ping"
                    }`}
                    style={{ animationDuration: "3s" }}
                  />
                </div>

                {/* Marker */}
                <Link
                  href={loc.href}
                  className={`relative z-10 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg cursor-pointer ${
                    activeId === loc.id
                      ? "bg-forest-600 text-white scale-125 shadow-xl"
                      : "bg-white text-forest-700 hover:scale-110"
                  }`}
                >
                  {loc.icon}
                </Link>

                {/* Tooltip */}
                <div
                  className={`absolute z-20 w-72 transition-all duration-300 pointer-events-none ${
                    activeId === loc.id
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-2"
                  } ${
                    loc.y > 50 ? "bottom-full mb-4" : "top-full mt-4"
                  } ${
                    loc.x > 60 ? "right-0" : loc.x < 30 ? "left-0" : "left-1/2 -translate-x-1/2"
                  }`}
                >
                  <div className="bg-white rounded-2xl shadow-2xl p-5 border border-sand-200">
                    <h3 className="font-serif text-lg font-semibold text-forest-800 mb-1.5">
                      {t(loc.nameKey)}
                    </h3>
                    <p className="text-sm text-sand-600 leading-relaxed">
                      {t(loc.descKey)}
                    </p>
                    <span className="inline-block mt-3 text-xs font-semibold text-terracotta-500 uppercase tracking-wider">
                      Click to explore &rarr;
                    </span>
                  </div>
                </div>

                {/* Label */}
                <span
                  className={`absolute left-1/2 -translate-x-1/2 mt-2 top-full whitespace-nowrap font-hand text-base font-semibold transition-all duration-300 ${
                    activeId === loc.id
                      ? "text-forest-700 opacity-100"
                      : "text-sand-600 opacity-70"
                  }`}
                >
                  {t(loc.nameKey)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
