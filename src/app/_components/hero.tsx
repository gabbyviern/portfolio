"use client";

import React from "react";
import { HERO_SHOWREEL } from "../portfolio-data";

export function Hero() {
  const hasShowreelVideo = Boolean(HERO_SHOWREEL.showreelUrl && HERO_SHOWREEL.showreelUrl.trim().length > 0);

  return (
    <section
      id="hero"
      className="relative min-h-[580px] sm:min-h-[660px] md:min-h-[720px] h-[100dvh] md:h-screen w-full overflow-hidden flex items-center justify-center bg-[#090a0c] pt-16 md:pt-0"
    >
      {/* Top and Bottom Letterbox Bars Accent */}
      <div className="absolute top-0 left-0 w-full h-2 bg-black z-30 pointer-events-none border-b border-white/5" />
      <div className="absolute bottom-0 left-0 w-full h-2 bg-black z-30 pointer-events-none border-t border-white/5" />

      {/* Background Media Slot (Video with Poster Fallback) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {hasShowreelVideo ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={HERO_SHOWREEL.posterUrl}
            className="w-full h-full object-cover opacity-35 filter brightness-75 contrast-125"
          >
            <source src={HERO_SHOWREEL.showreelUrl} type="video/mp4" />
          </video>
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={HERO_SHOWREEL.posterUrl}
            alt="Cinematic Video Editor Ambient Background"
            className="w-full h-full object-cover opacity-35 filter brightness-75 contrast-125"
          />
        )}

        {/* Cinematic Film Grain & Vignette Overlay */}
        <div className="absolute inset-0 film-grain opacity-40 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090a0c] via-[#090a0c]/65 to-[#090a0c]/85" />
      </div>

      {/* Editor's Camera HUD / Timecode Overlay Elements */}
      <div className="absolute top-20 sm:top-24 left-4 sm:left-6 right-4 sm:right-6 hidden md:flex items-center justify-between z-20 text-[10px] font-mono tracking-widest text-neutral-400 pointer-events-none">
        <div className="flex items-center space-x-3">
          <span className="inline-flex items-center space-x-1.5 px-2 py-0.5 rounded bg-white/5 border border-white/10 text-neutral-300">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span>REC</span>
          </span>
          <span>TC 00:00:01:00</span>
        </div>
        <div className="flex items-center space-x-4">
          <span>FPS 24.00</span>
          <span>RES 3840x2160</span>
          <span className="text-neutral-400">PRORES 422 HQ</span>
        </div>
      </div>

      {/* Hero Content Center */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center py-6 sm:py-8 fade-in-up">
        {/* Editor Badge */}
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-4 sm:mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.25em] uppercase font-mono text-neutral-300 font-medium">
            AI Video Editor
          </span>
          <span className="text-neutral-400 font-mono text-[10px]">|</span>
          <span className="text-neutral-400 font-mono text-[10px]">{HERO_SHOWREEL.playbackBadge}</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-white tracking-tight mb-4 sm:mb-6 leading-tight">
          Hi, I&apos;m <span className="italic font-normal">Gab!</span>
        </h1>

        {/* Tagline */}
        <p className="text-sm sm:text-base md:text-xl font-light text-neutral-300 max-w-2xl mx-auto leading-relaxed mb-6 sm:mb-10 tracking-wide px-2">
          Freshly graduated Computer Engineer and CSC eligible, with a passion for editing AI-generated and traditional videos.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto w-full">
          <a
            href="#contact"
            className="w-full sm:w-auto inline-block relative py-3.5 sm:py-4 px-8 sm:px-10 bg-white hover:bg-neutral-200 text-black transition-all duration-300 min-w-0 sm:min-w-[200px] text-center rounded font-semibold text-xs tracking-[0.15em] sm:tracking-[0.2em] uppercase shadow-lg shadow-white/5 hover:scale-[1.02]"
          >
            Let&apos;s Work Together
          </a>
          <a
            href="#work"
            className="w-full sm:w-auto inline-block relative py-3.5 sm:py-4 px-8 sm:px-10 bg-transparent hover:bg-white/5 text-neutral-300 hover:text-white border border-white/20 hover:border-white/40 transition-all duration-300 min-w-0 sm:min-w-[200px] text-center rounded text-xs tracking-[0.15em] sm:tracking-[0.2em] uppercase flex items-center justify-center space-x-2"
          >
            <span>Explore Works</span>
            <span className="font-mono text-[10px] text-neutral-400">▶</span>
          </a>
        </div>
      </div>

      {/* Bottom Timeline Tick Motif & Scroll Indicator */}
      <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 z-20 flex items-center justify-between text-[10px] font-mono text-neutral-400 pointer-events-none">
        <span className="hidden sm:inline">TIMELINE // V1 A1-A4</span>
        <div className="flex flex-col items-center mx-auto opacity-70 hover:opacity-100 transition-opacity">
          <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.3em] font-mono mb-1 text-neutral-400">Playhead</span>
          <div className="w-px h-5 sm:h-6 bg-gradient-to-b from-white/70 to-transparent animate-bounce" />
        </div>
        <span className="hidden sm:inline">SEQ 01 // 00:00:00:00</span>
      </div>
    </section>
  );
}
