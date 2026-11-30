"use client";

import React from "react";
import { SERVICES } from "../portfolio-data";

export function Services() {
  return (
    <section id="services" className="py-14 sm:py-20 md:py-32 bg-[#0e1014] px-4 sm:px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center space-x-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-neutral-400 mb-2 sm:mb-3">
            <span>OFFERINGS</span>
            <span>//</span>
            <span>CREATIVE CAPABILITIES</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif text-white tracking-tight mb-3 sm:mb-4">
            Services &amp; Specializations
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm md:text-base font-light leading-relaxed">
            Custom-tailored video production and post-production solutions, combining high-efficiency AI generation with hands-on timeline mastery.
          </p>
        </div>

        {/* 3 Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
          {SERVICES.map((srv) => (
            <div
              key={srv.id}
              className="p-6 sm:p-8 rounded-xl bg-[#111317] border border-white/10 hover:border-white/30 transition-all duration-300 flex flex-col justify-between shadow-xl group"
            >
              <div>
                <div className="flex items-center justify-between mb-4 sm:mb-6 pb-2.5 sm:pb-3 border-b border-white/10">
                  <span className="text-[10px] sm:text-[11px] font-mono tracking-widest text-emerald-400 uppercase">
                    {srv.category}
                  </span>
                  <span className="text-[10px] font-mono text-neutral-400">
                    {srv.timecode}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-serif text-white mb-3 sm:mb-4 group-hover:text-neutral-200 transition-colors">
                  {srv.title}
                </h3>

                <p className="text-xs sm:text-sm font-light text-neutral-400 leading-relaxed mb-6 sm:mb-8">
                  {srv.description}
                </p>
              </div>

              {/* Deliverable Highlights */}
              <div className="pt-5 sm:pt-6 border-t border-white/5">
                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-2.5 sm:mb-3">
                  Scope Includes
                </span>
                <ul className="space-y-1.5 sm:space-y-2">
                  {srv.highlights.map((item) => (
                    <li key={item} className="flex items-center space-x-2 text-xs text-neutral-300 font-light">
                      <span className="text-white/40">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
