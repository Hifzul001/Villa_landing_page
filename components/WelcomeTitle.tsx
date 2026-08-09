"use client";

import React, { useEffect, useRef } from "react";

export default function WelcomeTitle() {
  const titleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleFrameUpdate = (e: Event) => {
      const customEvt = e as CustomEvent<{ frame: number }>;
      const frame = customEvt.detail?.frame || 1;

      const titleEl = titleRef.current;
      if (!titleEl) return;

      const MAX_FRAME = 80;

      if (frame <= MAX_FRAME) {
        const progress = Math.max(0, Math.min(1, (frame - 1) / (MAX_FRAME - 1)));
        const opacity = Math.max(0, 1 - progress);
        const translateY = -progress * 100; // Moves UP while scrolling through frames 1-80

        titleEl.style.opacity = opacity.toString();
        titleEl.style.transform = `translate3d(-50%, calc(-50% + ${translateY}px), 0)`;
        titleEl.style.visibility = opacity > 0.01 ? "visible" : "hidden";
      } else {
        titleEl.style.opacity = "0";
        titleEl.style.visibility = "hidden";
      }
    };

    // Initial positioning setup
    const titleEl = titleRef.current;
    if (titleEl) {
      titleEl.style.opacity = "1";
      titleEl.style.visibility = "visible";
      titleEl.style.transform = "translate3d(-50%, -50%, 0)";
    }

    window.addEventListener("frameupdate", handleFrameUpdate, { passive: true });
    return () => window.removeEventListener("frameupdate", handleFrameUpdate);
  }, []);

  return (
    <div
      ref={titleRef}
      className="fixed top-[57%] left-1/2 z-30 pointer-events-none text-center transition-all duration-75 ease-out w-full px-6 max-w-5xl"
      style={{
        transform: "translate3d(-50%, -50%, 0)",
      }}
    >
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/60 border border-amber-400/30 text-amber-300 text-xs font-mono tracking-widest uppercase mb-4 shadow-xl backdrop-blur-md">
        <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
        <span>EXCLUSIVE ESTATE</span>
      </div>

      <h1 className="font-serif text-xl sm:text-2xl md:text-4xl font-light tracking-widest text-neutral-100 uppercase leading-tight drop-shadow-[0_12px_35px_rgba(0,0,0,0.95)]">
        WELCOME TO THE GRAND VILLA
      </h1>
    </div>
  );
}
