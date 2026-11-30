"use client";

import React from "react";

export function About() {
  return (
    <section id="about" className="py-14 sm:py-20 md:py-32 bg-[#090a0c] text-center border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Icon Accent */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white shadow-xl">
            <svg
              className="w-6 h-6 sm:w-7 sm:h-7"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="23 7 16 12 23 17 23 7" />
              <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
            </svg>
          </div>
        </div>

        <span className="text-xs uppercase tracking-[0.3em] font-mono text-neutral-400 block mb-2 sm:mb-3">
          About Gabriel
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif text-white tracking-tight mb-6 sm:mb-8">
          Engineering Logic Meets Creative Vision
        </h2>

        {/* Exact User Biography Paragraph */}
        <div className="bg-white/[0.02] border border-white/10 rounded-xl p-5 sm:p-8 md:p-12 mb-6 sm:mb-8 shadow-xl">
          <p className="text-sm sm:text-base md:text-lg font-light text-neutral-300 leading-relaxed text-left sm:text-center">
            Computer Engineering graduate and Civil Service Professional eligible with hands-on experience in video editing, graphic design, and technical support. Skilled in Adobe Premiere Pro and Photoshop with a growing focus on AI-assisted video creation. Fast learner, detail-oriented, and dependable in both independent and team settings.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <a
              href="#resume"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-3 sm:py-2.5 rounded bg-white hover:bg-neutral-200 text-black text-xs font-mono font-semibold uppercase tracking-wider transition-all"
            >
              <span>View Full Credentials</span>
              <span>&darr;</span>
            </a>
            <a
              href="/assets/Gabriel_Casino_Resume.pdf"
              download="Gabriel_Casino_Resume.pdf"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-3 sm:py-2.5 rounded bg-white/5 hover:bg-white/10 border border-white/20 hover:border-white/40 text-neutral-200 hover:text-white text-xs font-mono uppercase tracking-wider transition-all"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>Download CV (PDF)</span>
            </a>
          </div>
        </div>

        {/* What I Offer Row */}
        <div className="text-left mb-8 sm:mb-16">
          <h3 className="text-xs uppercase tracking-[0.25em] font-mono text-neutral-400 text-center mb-6 sm:mb-8">
            What I Offer
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div className="p-5 sm:p-6 rounded-lg bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all">
              <h4 className="text-base sm:text-lg font-serif text-white mb-2">AI-Enhanced Videos</h4>
              <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
                Producing high-impact generative visual clips, stylized transitions, and cinematic concept videos with state-of-the-art AI tooling.
              </p>
            </div>
            <div className="p-5 sm:p-6 rounded-lg bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all">
              <h4 className="text-base sm:text-lg font-serif text-white mb-2">Short-Form Content</h4>
              <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
                Fast-paced, high-retention vertical videos optimized for TikTok, Instagram Reels, and YouTube Shorts with snappy text and sound hooks.
              </p>
            </div>
            <div className="p-5 sm:p-6 rounded-lg bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all">
              <h4 className="text-base sm:text-lg font-serif text-white mb-2">Full Post-Production</h4>
              <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
                Complete timeline editing with Premiere Pro, including audio cleanup, pacing, multi-track scoring, color balancing, and thumbnail creation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
