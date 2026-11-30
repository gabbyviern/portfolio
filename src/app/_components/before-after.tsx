"use client";

import React, { useState, useRef, useCallback } from "react";
import { BEFORE_AFTER_COMPARISON } from "../portfolio-data";

export function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) {
      handleMove(e.clientX);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      setSliderPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === "ArrowRight") {
      setSliderPosition((prev) => Math.min(100, prev + 5));
    }
  };

  return (
    <section id="comparison" className="py-14 sm:py-20 md:py-32 bg-[#0e1014] px-4 sm:px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center space-x-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-neutral-400 mb-2 sm:mb-3">
            <span>GRADING SUITE</span>
            <span>//</span>
            <span>SPLIT SCREEN INSPECTOR</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif text-white tracking-tight mb-3 sm:mb-4">
            {BEFORE_AFTER_COMPARISON.title}
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm md:text-base font-light leading-relaxed">
            {BEFORE_AFTER_COMPARISON.subtitle}
          </p>
        </div>

        {/* Interactive Comparison Viewport */}
        <div
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="slider"
          aria-valuenow={Math.round(sliderPosition)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Before and after video editing comparison slider"
          className="relative w-full aspect-video rounded-xl overflow-hidden bg-black border border-white/15 shadow-2xl select-none cursor-ew-resize focus:outline-none focus:ring-1 focus:ring-white/40"
        >
          {/* Base Layer: "After" Image (Final Edit) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BEFORE_AFTER_COMPARISON.afterImage}
            alt={BEFORE_AFTER_COMPARISON.afterLabel}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Top Layer: "Before" Image (Raw AI), clipped to slider position */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${sliderPosition}%` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BEFORE_AFTER_COMPARISON.beforeImage}
              alt={BEFORE_AFTER_COMPARISON.beforeLabel}
              className="absolute inset-0 w-full h-full object-cover max-w-none"
              style={{
                width: containerRef.current ? `${containerRef.current.offsetWidth}px` : "100%",
              }}
            />
          </div>

          {/* Dividing Vertical Line */}
          <div
            className="absolute top-0 bottom-0 w-[2px] bg-white z-20 pointer-events-none shadow-[0_0_10px_rgba(255,255,255,0.5)]"
            style={{ left: `${sliderPosition}%` }}
          >
            {/* Circular Handle Knob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white text-black flex items-center justify-center shadow-2xl border border-black/20">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 fill-current" viewBox="0 0 24 24">
                <path d="M8.5 7l-5 5 5 5V7zm7 0v10l5-5-5-5z" />
              </svg>
            </div>
          </div>

          {/* Persistent Label Badges */}
          <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 pointer-events-none">
            <span className="px-2 sm:px-3 py-0.5 sm:py-1 rounded bg-[#090a0c]/85 border border-white/10 text-[9px] sm:text-[10px] font-mono tracking-widest text-neutral-300 backdrop-blur-md">
              {BEFORE_AFTER_COMPARISON.beforeLabel}
            </span>
          </div>
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 pointer-events-none">
            <span className="px-2 sm:px-3 py-0.5 sm:py-1 rounded bg-[#090a0c]/85 border border-white/10 text-[9px] sm:text-[10px] font-mono tracking-widest text-neutral-300 backdrop-blur-md">
              {BEFORE_AFTER_COMPARISON.afterLabel}
            </span>
          </div>

          {/* Bottom Split Position Indicator */}
          <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
            <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded bg-black/75 border border-white/10 text-[9px] sm:text-[10px] font-mono tracking-wider text-neutral-400 backdrop-blur-sm whitespace-nowrap">
              SPLIT {Math.round(sliderPosition)}% : {100 - Math.round(sliderPosition)}%
            </span>
          </div>
        </div>

        {/* Accessibility & Keyboard Helper */}
        <p className="mt-4 text-center text-xs font-mono text-neutral-400">
          Tip: Click and drag or use Left/Right arrow keys on keyboard to slide.
        </p>
      </div>
    </section>
  );
}
