"use client";

import React from "react";

export function Stats() {
  return (
    <section id="stats" className="py-16 md:py-20 bg-[#0e1014] border-y border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
          {/* Stat 1 */}
          <div className="pt-6 md:pt-0 px-4">
            <span className="block text-4xl md:text-5xl font-serif text-white mb-2 font-normal">
              50+
            </span>
            <span className="text-[11px] md:text-xs text-neutral-400 uppercase tracking-widest font-mono">
              [TODO: Videos Edited]
            </span>
          </div>

          {/* Stat 2 */}
          <div className="pt-6 md:pt-0 px-4">
            <span className="block text-4xl md:text-5xl font-serif text-white mb-2 font-normal">
              4+
            </span>
            <span className="text-[11px] md:text-xs text-neutral-400 uppercase tracking-widest font-mono">
              [TODO: Core Creative Tools]
            </span>
          </div>

          {/* Stat 3 */}
          <div className="pt-6 md:pt-0 px-4">
            <span className="block text-4xl md:text-5xl font-serif text-white mb-2 font-normal">
              100%
            </span>
            <span className="text-[11px] md:text-xs text-neutral-400 uppercase tracking-widest font-mono">
              [TODO: Client Dedication]
            </span>
          </div>

          {/* Stat 4 */}
          <div className="pt-6 md:pt-0 px-4">
            <span className="block text-4xl md:text-5xl font-serif text-white mb-2 font-normal">
              CSC
            </span>
            <span className="text-[11px] md:text-xs text-neutral-400 uppercase tracking-widest font-mono">
              Civil Service Eligible
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
