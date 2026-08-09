"use client";

import React, { useState, useRef } from "react";

// Room data for the interactive 360° tour preview
const TOUR_ROOMS = [
  {
    id: "lounge",
    name: "Main Grand Lounge",
    level: "Level 01",
    specs: "14ft Double-Height Ceilings • Custom Italian Marble Floor • Motorized Glass Walls",
    image: "/frames/frame_00100.jpg",
    angleOffset: 0,
  },
  {
    id: "pool",
    name: "Infinity Pool & Deck",
    level: "Outdoor Terrace",
    specs: "Heated Rim-Flow Edge • Underwater Audio • Built-in Firepit Lounge",
    image: "/frames/frame_00450.jpg",
    angleOffset: 90,
  },
  {
    id: "master",
    name: "Primary Ocean Suite",
    level: "Level 02",
    specs: "Panaromic Ocean Views • Dual Spa Ensuite • Biometric Safe Walk-in Closet",
    image: "/frames/frame_00800.jpg",
    angleOffset: 180,
  },
  {
    id: "cinema",
    name: "Dolby Atmos Cinema",
    level: "Sub-Level 01",
    specs: "16 Ergonomic Recliners • 4K Laser Projection • Sound Isolation Acoustic Walls",
    image: "/frames/frame_01100.jpg",
    angleOffset: 270,
  },
];

// Specification categories data
const SPEC_CATEGORIES = [
  {
    id: "architecture",
    title: "Architecture & Materials",
    icon: "🏛️",
    features: [
      { label: "Total Plot Area", value: "22,000 Sq. Ft." },
      { label: "Built-up Living Area", value: "14,500 Sq. Ft." },
      { label: "Ceiling Heights", value: "14 Ft. Double Height" },
      { label: "Facade Glass", value: "Low-E Triple Glazed Acoustic Glass" },
      { label: "Primary Flooring", value: "Bookmatched Calacatta Marble & Smoked Oak" },
      { label: "Structural Frame", value: "Seismic Grade Post-Tensioned Concrete" },
    ],
  },
  {
    id: "amenities",
    title: "Luxury Amenities",
    icon: "💎",
    features: [
      { label: "Swimming Pool", value: "75ft Heated Rim-Flow Infinity Pool" },
      { label: "Wine Sanctuary", value: "Climate Controlled 1,200 Bottle Cellar" },
      { label: "Private Cinema", value: "16-Seat Dolby Atmos Cinema Room" },
      { label: "Wellness Suite", value: "Finnish Cedar Sauna & Cold Plunge Spa" },
      { label: "Car Gallery", value: "6-Vehicle Underground Climate Showroom" },
      { label: "Outdoor Dining", value: "Full Outdoor Chef Kitchen & Fire Pit" },
    ],
  },
  {
    id: "smart",
    title: "Smart Home Tech",
    icon: "⚡",
    features: [
      { label: "Automation Core", value: "Crestron Horizon OS Integration" },
      { label: "Lighting System", value: "Lutron Palladiom & Dynamic Tunable White" },
      { label: "Security & Access", value: "Biometric AI Camera Surveillance & Facial Entry" },
      { label: "Climate Control", value: "Multi-Zone Radiant Floor & Silent HVAC" },
      { label: "Audio Network", value: "Sonance Architectural Invisible In-Wall Speakers" },
      { label: "Solar Energy", value: "35kW Solar Roof Array with Tesla Powerwalls" },
    ],
  },
];

export default function VillaSpecifications() {
  const [activeRoomIndex, setActiveRoomIndex] = useState(0);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [activeCategory, setActiveCategory] = useState("architecture");

  const activeRoom = TOUR_ROOMS[activeRoomIndex];

  // 360° Interactive Drag Handler
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStartX(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartX;
    setRotationAngle((prev) => (prev + deltaX * 0.4) % 360);
    setDragStartX(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <section id="villa-specifications" className="relative z-30 bg-neutral-950 text-white py-24 px-6 md:px-16 border-t border-amber-500/20">
      {/* Background Subtle Gradient Lights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-96 bg-amber-500/5 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto space-y-24">
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-mono tracking-widest uppercase">
            <span>Residence Breakdown</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-light text-neutral-100 tracking-wide">
            VILLA SPECIFICATIONS & DETAILS
          </h2>
          <p className="text-neutral-400 text-sm md:text-base font-sans font-light leading-relaxed">
            Every architectural nuance engineered for uncompromising elegance, state-of-the-art automation, and ultimate coastal privacy.
          </p>
        </div>

        {/* KEY METRICS GRID */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { metric: "14,500", unit: "SQ FT", label: "Built-up Interior Space" },
            { metric: "8 / 10", unit: "BEDS & BATHS", label: "Ensuite Primary Quarters" },
            { metric: "360°", unit: "PANORAMA", label: "Unobstructed Hilltop Views" },
            { metric: "6 CARS", unit: "SUBTERRANEAN", label: "Underground Vehicle Gallery" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-neutral-900/60 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-amber-400/30 transition-all duration-300 group"
            >
              <div className="text-3xl md:text-4xl font-serif text-amber-200 group-hover:text-amber-400 transition-colors">
                {item.metric}
              </div>
              <div className="text-xs font-mono tracking-widest text-amber-400/80 mt-1 uppercase">
                {item.unit}
              </div>
              <div className="text-neutral-400 text-xs mt-3 font-sans">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* 360° INTERACTIVE VIRTUAL TOUR SECTION */}
        <div className="bg-neutral-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
                <span className="text-xs font-mono uppercase text-amber-400 tracking-wider">
                  360° Interactive Space Tour
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-serif font-light text-neutral-100 mt-1">
                {activeRoom.name}
              </h3>
            </div>

            {/* Room Selector Buttons */}
            <div className="flex flex-wrap gap-2">
              {TOUR_ROOMS.map((room, idx) => (
                <button
                  key={room.id}
                  onClick={() => setActiveRoomIndex(idx)}
                  className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all duration-300 border ${
                    activeRoomIndex === idx
                      ? "bg-amber-400 text-neutral-950 font-bold border-amber-400 shadow-md shadow-amber-400/20"
                      : "bg-neutral-800/80 text-neutral-300 border-white/10 hover:border-amber-400/40"
                  }`}
                >
                  {room.name}
                </button>
              ))}
            </div>
          </div>

          {/* 360° Panorama Viewport Canvas / Frame Viewer */}
          <div
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className="relative h-[360px] md:h-[480px] rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing select-none group border border-white/10"
          >
            {/* Room Preview Image with 360 pan effect */}
            <img
              src={activeRoom.image}
              alt={activeRoom.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-100 ease-out scale-105"
              style={{
                transform: `scale(1.08) translateX(${(rotationAngle % 360) * 0.15}px)`,
              }}
            />
            {/* Vignette & Gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />

            {/* 360° Indicator Overlay Badge */}
            <div className="absolute top-6 left-6 z-20 flex items-center gap-3 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-xs font-mono">
              <span className="w-6 h-6 rounded-full border border-amber-400/60 flex items-center justify-center text-[10px] text-amber-300 font-bold animate-spin-slow">
                360°
              </span>
              <span className="text-neutral-200">Drag horizontally to pan view</span>
            </div>

            {/* Rotation Angle Meter */}
            <div className="absolute top-6 right-6 z-20 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 text-[11px] font-mono text-amber-300">
              PAN ANGLE: {Math.round((rotationAngle % 360 + 360) % 360)}°
            </div>

            {/* Room Detail Footer Badge */}
            <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs font-mono text-neutral-300 bg-black/60 backdrop-blur-md p-4 rounded-xl border border-white/10">
              <div>
                <span className="text-amber-400 uppercase font-semibold">{activeRoom.level}</span>
                <p className="text-neutral-200 mt-0.5">{activeRoom.specs}</p>
              </div>
              <span className="text-[10px] text-neutral-500 uppercase tracking-widest">
                Interactive Panoramic Preview
              </span>
            </div>
          </div>
        </div>

        {/* DETAILED SPECIFICATIONS CATEGORIES */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <h3 className="text-2xl md:text-3xl font-serif text-neutral-100">
              Technical Specifications
            </h3>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {SPEC_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all border ${
                    activeCategory === cat.id
                      ? "bg-neutral-100 text-neutral-950 font-bold border-white"
                      : "bg-neutral-900 text-neutral-400 border-white/10 hover:border-white/30"
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPEC_CATEGORIES.find((c) => c.id === activeCategory)?.features.map((feat, i) => (
              <div
                key={i}
                className="bg-neutral-900/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-amber-400/40 transition-all duration-300 group"
              >
                <span className="text-xs font-mono text-amber-400 uppercase tracking-wider block mb-2">
                  0{i + 1} / {feat.label}
                </span>
                <p className="text-base md:text-lg font-serif text-neutral-100 group-hover:text-amber-200 transition-colors">
                  {feat.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* PRIVATE INQUIRY & CONTACT CALLOUT */}
        <div id="private-inquiry" className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-950/40 via-neutral-900 to-amber-950/20 border border-amber-500/30 p-8 md:p-14 text-center space-y-6">
          <div className="max-w-2xl mx-auto space-y-4">
            <h3 className="text-3xl md:text-5xl font-serif text-amber-100 font-light">
              REQUEST PRIVATE VILLA DOSSIER
            </h3>
            <p className="text-neutral-300 text-sm md:text-base font-light">
              Schedule an exclusive private showing or request full architectural blueprints & engineering floorplans.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:concierge@auravilla.com"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-amber-400 text-neutral-950 font-mono text-xs font-bold uppercase tracking-widest hover:bg-amber-300 transition-colors shadow-lg shadow-amber-400/20"
              >
                Schedule Private Viewing
              </a>
              <button
                onClick={() => alert("Downloading Villa Specifications PDF Dossier...")}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-neutral-800 border border-white/20 text-neutral-200 font-mono text-xs font-semibold uppercase tracking-widest hover:bg-neutral-700 transition-colors"
              >
                Download PDF Dossier
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
