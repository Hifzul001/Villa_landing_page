"use client";

import React, { useEffect, useRef } from "react";

export interface TimelineSection {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  details: string;
  startFrame: number;
  endFrame: number;
  position: "left" | "right";
}

export const TIMELINE_SECTIONS: TimelineSection[] = [
  {
    id: "entrance",
    number: "01",
    title: "GRAND ENTRANCE",
    subtitle: "Double-Height Foyer & Fluted Wood Accents",
    details: "14ft Pivot Door • Calacatta Marble • Integrated Light Columns",
    startFrame: 1,
    endFrame: 180,
    position: "left",
  },
  {
    id: "living",
    number: "02",
    title: "MAIN LIVING LOUNGE",
    subtitle: "Open Concept Panoramic Ocean Sanctuary",
    details: "Frameless Glass Walls • Custom Italian Furniture • Sunken Lounge",
    startFrame: 181,
    endFrame: 380,
    position: "right",
  },
  {
    id: "kitchen",
    number: "03",
    title: "GOURMET CHEF KITCHEN",
    subtitle: "Custom Gaggenau Appliances & Monolithic Island",
    details: "Bookmatched Marble Island • Concealed Butler Pantry • Climate Bar",
    startFrame: 381,
    endFrame: 580,
    position: "left",
  },
  {
    id: "master",
    number: "04",
    title: "PRIMARY MASTER SUITE",
    subtitle: "Hilltop Ocean Panorama & Cantilever Terrace",
    details: "Custom Floating Bed • Biometric Lock Safe • Private Fireplace Lounge",
    startFrame: 581,
    endFrame: 780,
    position: "right",
  },
  {
    id: "bathroom",
    number: "05",
    title: "ENSUITE SPA SANCTUARY",
    subtitle: "Freestanding Soaking Tub & Dual Rain Showers",
    details: "Heated Marble Floors • Chromotherapy Lighting • Smart Mirror Tech",
    startFrame: 781,
    endFrame: 870,
    position: "left",
  },
  {
    id: "garden",
    number: "06",
    title: "BOTANICAL ZEN GARDEN",
    subtitle: "75ft Rim-Flow Infinity Pool & Firepit Deck",
    details: "Underwater Sound System • Reflection Pond • Solar Facade Glass",
    startFrame: 871,
    endFrame: 1080,
    position: "right",
  },
];

export default function TimelineOverlays() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleFrameUpdate = (e: Event) => {
      const customEvt = e as CustomEvent<{ frame: number }>;
      const frame = customEvt.detail?.frame || 1;

      TIMELINE_SECTIONS.forEach((sec, idx) => {
        const cardEl = cardRefs.current[idx];
        if (!cardEl) return;

        const isActive = frame >= sec.startFrame && frame <= sec.endFrame;
        const FADE_BUFFER = 25;
        let opacity = 0;

        if (isActive) {
          if (frame < sec.startFrame + FADE_BUFFER) {
            opacity = (frame - sec.startFrame) / FADE_BUFFER;
          } else if (frame > sec.endFrame - FADE_BUFFER) {
            opacity = (sec.endFrame - frame) / FADE_BUFFER;
          } else {
            opacity = 1;
          }
        }

        const translateY = isActive ? (1 - opacity) * 15 : 25;

        // Direct DOM style updates (0 React re-renders during scroll!)
        cardEl.style.opacity = Math.max(0, Math.min(1, opacity)).toString();
        cardEl.style.transform = `translate3d(0, ${translateY}px, 0)`;
        cardEl.style.visibility = opacity > 0.01 ? "visible" : "hidden";
      });
    };

    window.addEventListener("frameupdate", handleFrameUpdate, { passive: true });
    return () => window.removeEventListener("frameupdate", handleFrameUpdate);
  }, []);

  return (
    <>
      {TIMELINE_SECTIONS.map((sec, idx) => (
        <div
          key={sec.id}
          ref={(el) => { cardRefs.current[idx] = el; }}
          className={`fixed bottom-16 z-30 max-w-sm md:max-w-md w-full pointer-events-none transition-all duration-300 ease-out opacity-0 ${
            sec.position === "left" ? "left-6 md:left-14" : "right-6 md:right-14"
          }`}
          style={{ visibility: "hidden" }}
        >
          {/* Glassmorphism Timeline Card */}
          <div className="bg-neutral-950/85 backdrop-blur-md border border-white/15 rounded-2xl p-6 shadow-[0_16px_36px_rgba(0,0,0,0.6)] space-y-3 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-amber-400/50 before:to-transparent">
            {/* Header Badge */}
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <span className="font-mono text-[10px] tracking-widest text-amber-300 uppercase font-semibold">
                  TIMELINE {sec.number} / 06
                </span>
              </div>
              <span className="font-mono text-[10px] text-neutral-400">
                RANGE: #{sec.startFrame}-{sec.endFrame}
              </span>
            </div>

            {/* Title & Subtitle */}
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-light text-neutral-100 tracking-wide">
                {sec.title}
              </h3>
              <p className="text-xs font-sans text-neutral-300 font-light mt-1">
                {sec.subtitle}
              </p>
            </div>

            {/* Detail Tag */}
            <div className="pt-1">
              <span className="inline-block px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[10px] font-mono text-amber-200/90 tracking-wider">
                {sec.details}
              </span>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
