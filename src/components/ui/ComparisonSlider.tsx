"use client";

import { useRef, useState, useCallback } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

interface ComparisonSliderProps {
  before: string;
  after: string;
  label: string;
}

export default function ComparisonSlider({ before, after, label }: ComparisonSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const updatePosition = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(2, Math.min(98, (x / rect.width) * 100));
    setPosition(pct);
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      setIsDragging(true);
      setHasInteracted(true);
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      updatePosition(e.clientX);
    },
    [updatePosition]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging) return;
      updatePosition(e.clientX);
    },
    [isDragging, updatePosition]
  );

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        ref={containerRef}
        className={cn(
          "comparison-slider relative w-full aspect-[4/3] rounded-2xl overflow-hidden cursor-col-resize transition-shadow duration-300",
          isDragging ? "shadow-2xl ring-2 ring-accent-brass/30" : "shadow-lg hover:shadow-xl"
        )}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        {/* After image (full, underneath) */}
        <Image
          src={after}
          alt={`${label} - After`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />

        {/* Before image (clipped) */}
        <div
          className="absolute inset-0 transition-[clip-path] duration-75 ease-out"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={before}
            alt={`${label} - Before`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          {/* Slight desaturation on before image */}
          <div className="absolute inset-0 bg-charcoal-dark/10" />
        </div>

        {/* Divider line with glow */}
        <div
          className={cn(
            "absolute top-0 bottom-0 w-0.5 z-10 transition-all duration-75 ease-out",
            isDragging ? "bg-accent-brass shadow-[0_0_12px_rgba(184,150,62,0.5)]" : "bg-white shadow-[0_0_8px_rgba(0,0,0,0.3)]"
          )}
          style={{ left: `${position}%`, transform: "translateX(-50%)" }}
        >
          {/* Handle circle */}
          <div className={cn(
            "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white flex items-center justify-center transition-all duration-300",
            isDragging
              ? "w-14 h-14 shadow-2xl ring-4 ring-accent-brass/20"
              : "w-11 h-11 shadow-xl hover:w-13 hover:h-13"
          )}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={cn(
              "transition-colors duration-200",
              isDragging ? "text-accent-brass" : "text-charcoal-dark"
            )}>
              <path d="M7 4L3 10L7 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M13 4L17 10L13 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Labels with animation */}
        <div className={cn(
          "absolute top-4 left-4 z-10 bg-charcoal-dark/80 backdrop-blur-sm text-white text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full transition-all duration-300",
          position < 15 ? "opacity-0 -translate-x-2" : "opacity-100 translate-x-0"
        )}>
          Before
        </div>
        <div className={cn(
          "absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm text-charcoal-dark text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full transition-all duration-300",
          position > 85 ? "opacity-0 translate-x-2" : "opacity-100 translate-x-0"
        )}>
          After
        </div>

        {/* Hint animation — pulsing arrows before first interaction */}
        {!hasInteracted && (
          <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
            <div className="flex items-center gap-3 bg-charcoal-dark/60 backdrop-blur-sm px-5 py-2.5 rounded-full animate-pulse">
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" className="text-white">
                <path d="M7 4L3 10L7 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-white text-xs font-medium uppercase tracking-wider">Drag to Compare</span>
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" className="text-white">
                <path d="M13 4L17 10L13 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        )}
      </div>
      <span className="text-sm font-semibold text-charcoal uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}
