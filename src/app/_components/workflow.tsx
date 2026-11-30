"use client";

import React from "react";
import { WORKFLOW_STEPS } from "../portfolio-data";

export function Workflow() {
  return (
    <section id="workflow" className="py-14 sm:py-20 md:py-32 bg-[#090a0c] px-4 sm:px-6 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-16 border-b border-white/10 pb-6 sm:pb-8 gap-4 sm:gap-6">
          <div>
            <div className="flex items-center space-x-2 mb-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-neutral-400">
              <span className="text-white">TRACK 02</span>
              <span>//</span>
              <span>POST-PRODUCTION PIPELINE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif text-white tracking-tight">
              Workflow &amp; Process
            </h2>
          </div>
          <p className="text-neutral-400 text-xs sm:text-sm font-light max-w-md">
            From initial prompt architecture to the final timeline export: a structured, repeatable pipeline ensuring visual continuity and precision pacing.
          </p>
        </div>

        {/* Steps Grid / Timeline Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 relative">
          {WORKFLOW_STEPS.map((stepItem, idx) => (
            <div
              key={stepItem.step}
              className="p-5 sm:p-6 rounded-xl bg-[#111317] border border-white/10 hover:border-white/30 transition-all duration-300 flex flex-col justify-between shadow-lg group relative"
            >
              <div>
                {/* Step Header with Timecode Sequence */}
                <div className="flex items-center justify-between mb-4 sm:mb-6 pb-2.5 sm:pb-3 border-b border-white/10">
                  <span className="text-xl sm:text-2xl font-serif text-white font-normal group-hover:text-emerald-400 transition-colors">
                    {stepItem.step}
                  </span>
                  <span className="text-[10px] font-mono tracking-widest text-neutral-400">
                    {stepItem.sequence}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-serif text-white mb-2 sm:mb-3 group-hover:text-neutral-200 transition-colors">
                  {stepItem.title}
                </h3>

                <p className="text-xs text-neutral-400 font-light leading-relaxed mb-4 sm:mb-6">
                  {stepItem.description}
                </p>
              </div>

              {/* Tools Tag at Bottom */}
              <div className="pt-3 border-t border-white/5">
                <span className="text-[10px] font-mono text-neutral-400 block truncate">
                  {stepItem.toolsUsed}
                </span>
              </div>

              {/* Arrow Connector between steps for large screens */}
              {idx < WORKFLOW_STEPS.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 text-white/30 pointer-events-none">
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
