"use client";

import React from "react";

export function Stats() {
  return (
    <section id="stats" className="py-10 sm:py-16 md:py-20 bg-[#0e1014] border-y border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 md:gap-0 md:divide-x md:divide-white/10 text-center">
          {/* Stat 1 */}
          <div className="p-4 sm:p-6 md:p-0 md:px-4 rounded-xl md:rounded-none bg-[#111317] md:bg-transparent border border-white/5 md:border-0">
            <span className="block text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-1.5 sm:mb-2 font-normal">
              50+
            </span>
            <span className="text-[10px] sm:text-[11px] md:text-xs text-neutral-400 uppercase tracking-wider sm:tracking-widest font-mono">
              [TODO: Videos Edited]
            </span>
          </div>

          {/* Stat 2 */}
          <div className="p-4 sm:p-6 md:p-0 md:px-4 rounded-xl md:rounded-none bg-[#111317] md:bg-transparent border border-white/5 md:border-0">
            <span className="block text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-1.5 sm:mb-2 font-normal">
              4+
            </span>
            <span className="text-[10px] sm:text-[11px] md:text-xs text-neutral-400 uppercase tracking-wider sm:tracking-widest font-mono">
              [TODO: Core Creative Tools]
            </span>
          </div>

          {/* Stat 3 */}
          <div className="p-4 sm:p-6 md:p-0 md:px-4 rounded-xl md:rounded-none bg-[#111317] md:bg-transparent border border-white/5 md:border-0">
            <span className="block text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-1.5 sm:mb-2 font-normal">
              100%
            </span>
            <span className="text-[10px] sm:text-[11px] md:text-xs text-neutral-400 uppercase tracking-wider sm:tracking-widest font-mono">
              [TODO: Client Dedication]
            </span>
          </div>

          {/* Stat 4 */}
          <div className="p-4 sm:p-6 md:p-0 md:px-4 rounded-xl md:rounded-none bg-[#111317] md:bg-transparent border border-white/5 md:border-0">
            <span className="block text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-1.5 sm:mb-2 font-normal">
              CSC
            </span>
            <span className="text-[10px] sm:text-[11px] md:text-xs text-neutral-400 uppercase tracking-wider sm:tracking-widest font-mono">
              Civil Service Eligible
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
