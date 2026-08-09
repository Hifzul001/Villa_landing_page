"use client";

import React, { useEffect, useState } from "react";

export default function HeaderNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSpecs = () => {
    const specsSection = document.getElementById("villa-specifications");
    if (specsSection) {
      specsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-4 flex items-center justify-between transition-all duration-500 pointer-events-auto ${
        isScrolled
          ? "bg-black/60 backdrop-blur-2xl border-b border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.6)] py-3.5"
          : "bg-gradient-to-b from-black/60 to-transparent border-b border-transparent"
      }`}
    >
      {/* TOP LEFT: Minimal Elegant Logo */}
      <button
        onClick={scrollToTop}
        className="flex items-center gap-3 group text-left focus:outline-none"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-amber-200 p-0.5 shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform">
          <div className="w-full h-full bg-neutral-950 rounded-full flex items-center justify-center">
            <span className="font-serif font-bold text-amber-300 text-xs tracking-widest">
              V
            </span>
          </div>
        </div>
        <span className="font-serif text-base md:text-lg tracking-widest text-neutral-100 uppercase group-hover:text-amber-200 transition-colors drop-shadow-md">
          VILLA HORIZON
        </span>
      </button>

      {/* TOP RIGHT: Minimal Navigation Bar */}
      <nav className="flex items-center gap-6 md:gap-8 text-[11px] font-mono tracking-widest text-neutral-300 uppercase">
        <button
          onClick={scrollToTop}
          className="hover:text-amber-300 transition-colors hidden sm:block cursor-pointer"
        >
          Walkthrough
        </button>
        <button
          onClick={scrollToSpecs}
          className="hover:text-amber-300 transition-colors hidden sm:block cursor-pointer"
        >
          Specifications
        </button>
        <button
          onClick={scrollToSpecs}
          className="px-4 py-2 rounded-full bg-amber-400 text-neutral-950 font-mono text-[11px] font-bold uppercase tracking-wider hover:bg-amber-300 active:scale-95 transition-all shadow-md shadow-amber-400/20"
        >
          Schedule Tour
        </button>
      </nav>
    </header>
  );
}
