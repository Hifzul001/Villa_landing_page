"use client";

import React from "react";

export default function VisualEffectsOverlay() {
  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {/* Soft Luxury Vignette (Lightweight GPU-accelerated radial gradient) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(0,0,0,0.6)_100%)]" />
    </div>
  );
}
