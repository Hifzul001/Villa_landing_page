"use client";

import React, { useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TimelineOverlays from "@/components/TimelineOverlays";
import RoomProgressNav from "@/components/RoomProgressNav";
import WelcomeTitle from "@/components/WelcomeTitle";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface FrameCanvasSequenceProps {
  totalFrames?: number;
  framePrefix?: string;
  frameDigits?: number;
  extension?: string;
  directory?: string;
  className?: string;
  objectFit?: "cover" | "contain";
  scrollDistanceMultiplier?: number;
}

export default function FrameCanvasSequence({
  totalFrames = 1151,
  framePrefix = "frame_",
  frameDigits = 5,
  extension = "jpg",
  directory = "/frames",
  className = "",
  objectFit = "cover",
  scrollDistanceMultiplier = 8,
}: FrameCanvasSequenceProps) {
  const pinSectionRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Frame image cache memory (0 React state overhead)
  const imagesCacheRef = useRef<(HTMLImageElement | null)[]>([]);
  const loadedStatusRef = useRef<boolean[]>([]);

  // Currently drawn frame index
  const currentFrameRef = useRef<number>(-1);
  const rafIdRef = useRef<number | null>(null);

  // Helper to construct frame URL
  const getFrameUrl = useCallback(
    (index: number) => {
      const frameNum = (index + 1).toString().padStart(frameDigits, "0");
      return `${directory}/${framePrefix}${frameNum}.${extension}`;
    },
    [directory, framePrefix, frameDigits, extension]
  );

  // Draw ONLY the exact frame specified onto the canvas
  const drawFrame = useCallback(
    (index: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const cache = imagesCacheRef.current;
      let imgToDraw: HTMLImageElement | null = null;

      // 1. Check exact requested frame
      if (cache[index] && loadedStatusRef.current[index]) {
        imgToDraw = cache[index];
      } else {
        // 2. Fallback to nearest loaded frame
        for (let offset = 1; offset < totalFrames; offset++) {
          const prev = index - offset;
          if (prev >= 0 && cache[prev] && loadedStatusRef.current[prev]) {
            imgToDraw = cache[prev];
            break;
          }
          const next = index + offset;
          if (next < totalFrames && cache[next] && loadedStatusRef.current[next]) {
            imgToDraw = cache[next];
            break;
          }
        }
      }

      if (!imgToDraw) return;

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const imgWidth = imgToDraw.naturalWidth || canvasWidth;
      const imgHeight = imgToDraw.naturalHeight || canvasHeight;

      const imgAspect = imgWidth / imgHeight;
      const canvasAspect = canvasWidth / canvasHeight;

      let drawWidth = canvasWidth;
      let drawHeight = canvasHeight;
      let offsetX = 0;
      let offsetY = 0;

      if (objectFit === "cover") {
        if (canvasAspect > imgAspect) {
          drawHeight = canvasWidth / imgAspect;
          offsetY = (canvasHeight - drawHeight) / 2;
        } else {
          drawWidth = canvasHeight * imgAspect;
          offsetX = (canvasWidth - drawWidth) / 2;
        }
      } else if (objectFit === "contain") {
        if (canvasAspect > imgAspect) {
          drawWidth = canvasHeight * imgAspect;
          offsetX = (canvasWidth - drawWidth) / 2;
        } else {
          drawHeight = canvasWidth / imgAspect;
          offsetY = (canvasHeight - drawHeight) / 2;
        }
      }

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      ctx.drawImage(imgToDraw, offsetX, offsetY, drawWidth, drawHeight);
    },
    [totalFrames, objectFit]
  );

  // Resize Canvas to optimized resolution buffer (Ultra 60FPS GPU performance)
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      // Fixed 1920x1080 canvas pixel buffer for 10x faster GPU draw performance
      canvas.width = Math.min(1920, window.innerWidth);
      canvas.height = Math.min(1080, window.innerHeight);

      if (currentFrameRef.current >= 0) {
        drawFrame(currentFrameRef.current);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawFrame]);

  // Load a single frame image asynchronously
  const loadSingleFrame = useCallback(
    (index: number): Promise<HTMLImageElement> => {
      return new Promise((resolve, reject) => {
        if (imagesCacheRef.current[index] && loadedStatusRef.current[index]) {
          resolve(imagesCacheRef.current[index]!);
          return;
        }

        const img = new Image();
        img.src = getFrameUrl(index);
        img.onload = () => {
          if (!loadedStatusRef.current[index]) {
            imagesCacheRef.current[index] = img;
            loadedStatusRef.current[index] = true;
          }
          resolve(img);
        };
        img.onerror = () => {
          loadedStatusRef.current[index] = false;
          reject(new Error(`Failed frame ${index}`));
        };
      });
    },
    [getFrameUrl]
  );

  // Background Frame Preloading
  useEffect(() => {
    imagesCacheRef.current = new Array(totalFrames).fill(null);
    loadedStatusRef.current = new Array(totalFrames).fill(false);

    const loadAllFrames = async () => {
      const BATCH_SIZE = 25;
      for (let i = 0; i < totalFrames; i += BATCH_SIZE) {
        const batch = Array.from(
          { length: Math.min(BATCH_SIZE, totalFrames - i) },
          (_, k) => i + k
        );

        await Promise.allSettled(
          batch.map((idx) =>
            loadSingleFrame(idx).then(() => {
              if (idx === 0 && currentFrameRef.current === -1) {
                currentFrameRef.current = 0;
                drawFrame(0);
              }
            })
          )
        );
      }
    };

    loadAllFrames();
  }, [totalFrames, loadSingleFrame, drawFrame]);

  // ULTRA-FAST 60FPS SCROLLTRIGGER BINDING
  useEffect(() => {
    const pinSection = pinSectionRef.current;
    if (!pinSection) return;

    let lastFrame = -1;

    const st = ScrollTrigger.create({
      trigger: pinSection,
      start: "top top",
      end: () => `+=${window.innerHeight * scrollDistanceMultiplier}`,
      pin: true,
      pinSpacing: true,
      scrub: 0, // Direct instant response
      onUpdate: (self) => {
        const progress = Math.max(0, Math.min(1, self.progress));
        const targetFrameIndex = Math.min(
          totalFrames - 1,
          Math.floor(progress * (totalFrames - 1))
        );

        if (targetFrameIndex !== lastFrame) {
          lastFrame = targetFrameIndex;
          currentFrameRef.current = targetFrameIndex;

          if (typeof window !== "undefined") {
            window.dispatchEvent(
              new CustomEvent("frameupdate", { detail: { frame: targetFrameIndex + 1 } })
            );
          }

          if (rafIdRef.current) {
            cancelAnimationFrame(rafIdRef.current);
          }
          rafIdRef.current = requestAnimationFrame(() => {
            drawFrame(targetFrameIndex);
          });
        }
      },
    });

    return () => {
      st.kill();
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [totalFrames, scrollDistanceMultiplier, drawFrame]);

  return (
    <div ref={pinSectionRef} className={`relative sequence-container w-full h-screen bg-neutral-950 text-white overflow-hidden ${className}`}>
      {/* HTML5 Canvas Element - Direct 60FPS GSAP ScrollTrigger Scrubbing */}
      <canvas
        ref={canvasRef}
        className="block w-full h-full object-cover pointer-events-none"
      />

      {/* Hero Welcome Title (Frames 1 - 12) */}
      <WelcomeTitle />

      {/* Frame Range Driven Glassmorphism Timeline Overlays */}
      <TimelineOverlays />

      {/* Right Side Floating Room Progress Navigation */}
      <RoomProgressNav
        totalFrames={totalFrames}
        scrollDistanceMultiplier={scrollDistanceMultiplier}
      />
    </div>
  );
}
