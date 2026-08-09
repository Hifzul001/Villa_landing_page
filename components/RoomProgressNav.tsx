"use client";

import React, { useEffect, useRef } from "react";
import { TIMELINE_SECTIONS } from "@/components/TimelineOverlays";

interface RoomProgressNavProps {
  totalFrames?: number;
  scrollDistanceMultiplier?: number;
}

export default function RoomProgressNav({
  totalFrames = 1151,
  scrollDistanceMultiplier = 8,
}: RoomProgressNavProps) {
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ringRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleFrameUpdate = (e: Event) => {
      const customEvt = e as CustomEvent<{ frame: number }>;
      const frame = customEvt.detail?.frame || 1;

      TIMELINE_SECTIONS.forEach((sec, idx) => {
        const dotEl = dotRefs.current[idx];
        const ringEl = ringRefs.current[idx];
        const labelEl = labelRefs.current[idx];
        if (!dotEl || !ringEl || !labelEl) return;

        const isCurrent = frame >= sec.startFrame && frame <= sec.endFrame;

        if (isCurrent) {
          dotEl.className = "transition-all duration-300 rounded-full w-3 h-3 bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.8)] scale-110";
          ringEl.style.display = "block";
          labelEl.style.opacity = "1";
          labelEl.style.transform = "translateX(0)";
        } else {
          dotEl.className = "transition-all duration-300 rounded-full w-2 h-2 bg-neutral-600 group-hover:bg-neutral-400";
          ringEl.style.display = "none";
          labelEl.style.opacity = "0";
          labelEl.style.transform = "translateX(12px)";
        }
      });
    };

    window.addEventListener("frameupdate", handleFrameUpdate, { passive: true });
    return () => window.removeEventListener("frameupdate", handleFrameUpdate);
  }, []);

  const handleRoomClick = (startFrame: number) => {
    const targetProgress = (startFrame - 1) / (totalFrames - 1);
    const pinSection = document.querySelector(".sequence-container") as HTMLElement;

    if (pinSection) {
      const pinOffsetTop = pinSection.offsetTop;
      const totalScrollableDistance = window.innerHeight * scrollDistanceMultiplier;
      const targetY = pinOffsetTop + targetProgress * totalScrollableDistance;

      window.scrollTo({
        top: targetY,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="fixed right-6 md:right-8 top-1/2 -translate-y-1/2 z-40 flex flex-col items-end gap-5 pointer-events-auto">
      {TIMELINE_SECTIONS.map((sec, idx) => (
        <div
          key={sec.id}
          onClick={() => handleRoomClick(sec.startFrame)}
          className="group flex items-center gap-3 cursor-pointer py-1"
        >
          {/* Tooltip Label */}
          <div
            ref={(el) => { labelRefs.current[idx] = el; }}
            className="px-3 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono tracking-widest text-neutral-200 uppercase transition-all duration-300 pointer-events-none opacity-0 translate-x-3"
          >
            <span className="text-amber-400 font-bold mr-1.5">{sec.number}</span>
            {sec.title}
          </div>

          {/* Indicator Dot / Line */}
          <div className="relative flex items-center justify-center">
            <div
              ref={(el) => { dotRefs.current[idx] = el; }}
              className="transition-all duration-300 rounded-full w-2 h-2 bg-neutral-600 group-hover:bg-neutral-400"
            />
            {/* Outer Pulsing Ring */}
            <span
              ref={(el) => { ringRefs.current[idx] = el; }}
              className="absolute w-6 h-6 rounded-full border border-amber-400/50 animate-ping pointer-events-none hidden"
            />
          </div>
        </div>
      ))}

      {/* Progress Line */}
      <div className="absolute right-[5px] top-4 bottom-4 w-px bg-white/10 -z-10" />
    </div>
  );
}
