"use client";

import React from "react";
import { MARQUEE_TOOLS } from "../portfolio-data";

export function ToolsMarquee() {
  // Duplicate array for continuous seamless infinite loop
  const duplicatedTools = [...MARQUEE_TOOLS, ...MARQUEE_TOOLS];

  return (
    <div className="w-full bg-[#07080a] border-y border-white/5 py-3 sm:py-4 overflow-hidden relative select-none">
      {/* Edge Blur Gradients */}
      <div className="absolute top-0 bottom-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-[#07080a] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-[#07080a] to-transparent z-10 pointer-events-none" />

      {/* Marquee Track */}
      <div className="animate-marquee flex items-center space-x-6 sm:space-x-8">
        {duplicatedTools.map((tool, index) => (
          <div
            key={`${tool}-${index}`}
            className="flex items-center space-x-3 text-neutral-400 hover:text-white transition-colors duration-200 cursor-default"
          >
            <span className="font-mono text-[10px] text-neutral-400">#{(index % MARQUEE_TOOLS.length) + 1}</span>
            <span className="text-xs uppercase font-mono tracking-widest whitespace-nowrap font-medium">
              {tool}
            </span>
            <span className="text-white/20 text-xs">◆</span>
          </div>
        ))}
      </div>
    </div>
  );
}
