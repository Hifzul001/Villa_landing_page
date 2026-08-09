"use client";

import React, { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const followerRef = useRef<HTMLDivElement | null>(null);

  const posRef = useRef({ x: -100, y: -100 });
  const followerPosRef = useRef({ x: -100, y: -100 });
  const isHoveredRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };

      const target = e.target as HTMLElement | null;
      const isInteractive =
        target &&
        (target.tagName === "BUTTON" ||
          target.tagName === "A" ||
          target.closest("button") ||
          target.closest("a") ||
          target.classList.contains("cursor-pointer"));

      if (isInteractive !== isHoveredRef.current) {
        isHoveredRef.current = !!isInteractive;
        if (followerRef.current) {
          if (isInteractive) {
            followerRef.current.classList.add("scale-150", "border-amber-300/80", "bg-amber-400/10");
          } else {
            followerRef.current.classList.remove("scale-150", "border-amber-300/80", "bg-amber-400/10");
          }
        }
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    let rafId: number;
    const animate = () => {
      // Smooth lerp for outer follower ring
      followerPosRef.current.x += (posRef.current.x - followerPosRef.current.x) * 0.2;
      followerPosRef.current.y += (posRef.current.y - followerPosRef.current.y) * 0.2;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`;
      }
      if (followerRef.current) {
        followerRef.current.style.transform = `translate3d(${followerPosRef.current.x}px, ${followerPosRef.current.y}px, 0)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Central Cursor Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-amber-400 rounded-full shadow-[0_0_10px_rgba(251,191,36,0.9)] -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
      />

      {/* Trailing Outer Ring */}
      <div
        ref={followerRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-amber-400/50 -translate-x-1/2 -translate-y-1/2 transition-all duration-150 ease-out"
      />
    </div>
  );
}
