"use client";

import React from "react";
import FrameCanvasSequence from "@/components/FrameCanvasSequence";
import VillaSpecifications from "@/components/VillaSpecifications";
import HeaderNavbar from "@/components/HeaderNavbar";
import CustomCursor from "@/components/CustomCursor";
import VisualEffectsOverlay from "@/components/VisualEffectsOverlay";
import { useLenisGsapSync } from "@/hooks/useLenisGsapSync";

export default function Home() {
  // Initialize Lenis smooth scrolling synchronized frame-perfectly with GSAP ScrollTrigger
  useLenisGsapSync({
    duration: 1.2,
    smoothWheel: true,
  });

  return (
    <main className="relative bg-neutral-950 text-white selection:bg-amber-400 selection:text-neutral-950">
      {/* LUXURY CUSTOM CURSOR WITH TRAILING FOLLOWER RING */}
      <CustomCursor />

      {/* SUBTLE FILM GRAIN & LUXURY SOFT VIGNETTE OVERLAY */}
      <VisualEffectsOverlay />

      {/* MINIMAL TOP NAVBAR: Elegant logo (top-left) & minimal nav bar (top-right) */}
      <HeaderNavbar />

      {/* 1. PINNED GSAP SCROLLTRIGGER FRAME SEQUENCE WALKTHROUGH */}
      <section className="relative">
        <FrameCanvasSequence
          totalFrames={1151}
          framePrefix="frame_"
          frameDigits={5}
          extension="jpg"
          directory="/frames"
          objectFit="cover"
          scrollDistanceMultiplier={8}
        />
      </section>

      {/* 2. VILLA SPECIFICATIONS & RESIDENCE BREAKDOWN SECTION */}
      <VillaSpecifications />
    </main>
  );
}
