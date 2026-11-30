"use client";

import React, { useState } from "react";
import { PORTFOLIO_PROJECTS, type PortfolioProject } from "../portfolio-data";

interface WorksProps {
  onWatchVideo: (project: PortfolioProject) => void;
}

export function Works({ onWatchVideo }: WorksProps) {
  const [activeFilter, setActiveFilter] = useState<"all" | "ai" | "traditional">("all");

  const filteredProjects = PORTFOLIO_PROJECTS.filter((p) => {
    if (activeFilter === "all") return true;
    return p.category === activeFilter;
  });

  return (
    <section id="work" className="py-14 sm:py-20 md:py-32 bg-[#090a0c] px-4 sm:px-6 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header with Timeline Styling & Category Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-16 border-b border-white/10 pb-6 sm:pb-8 gap-4 sm:gap-6">
          <div>
            <div className="flex items-center space-x-2 mb-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-neutral-400">
              <span className="text-white">TRACK 01</span>
              <span>//</span>
              <span>VIDEO REEL &amp; CUTS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif text-white tracking-tight">
              Selected Works
            </h2>
          </div>

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs uppercase tracking-widest font-mono font-medium rounded border transition-all ${
                activeFilter === "all"
                  ? "border-white bg-white text-black"
                  : "border-white/10 bg-transparent text-neutral-400 hover:text-white hover:border-white/30"
              }`}
            >
              All Sequences
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter("ai")}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs uppercase tracking-widest font-mono font-medium rounded border transition-all ${
                activeFilter === "ai"
                  ? "border-white bg-white text-black"
                  : "border-white/10 bg-transparent text-neutral-400 hover:text-white hover:border-white/30"
              }`}
            >
              AI Videos
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter("traditional")}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs uppercase tracking-widest font-mono font-medium rounded border transition-all ${
                activeFilter === "traditional"
                  ? "border-white bg-white text-black"
                  : "border-white/10 bg-transparent text-neutral-400 hover:text-white hover:border-white/30"
              }`}
            >
              Traditional Edits
            </button>
          </div>
        </div>

        {/* Video Projects Grid with Featured Hero Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
          {filteredProjects.map((project, idx) => {
            const isFeatured = idx === 0 && activeFilter === "all";

            return (
              <article
                key={project.id}
                className={`group rounded-xl overflow-hidden bg-[#111317] border border-white/10 hover:border-white/30 transition-all duration-300 flex flex-col shadow-2xl relative ${
                  isFeatured ? "md:col-span-2 lg:flex-row" : ""
                }`}
              >
                {/* Media Container with Badges */}
                <div
                  className={`relative overflow-hidden bg-black/60 ${
                    isFeatured
                      ? "w-full lg:w-7/12 aspect-video"
                      : "w-full aspect-video"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.thumbnail}
                    alt={`${project.title} Video Thumbnail`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  {/* Dark Vignette Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                  {/* Top Badges (Category + Aspect Ratio) */}
                  <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between z-10 pointer-events-none">
                    <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 text-[9px] sm:text-[10px] font-mono tracking-widest uppercase bg-[#090a0c]/85 backdrop-blur-md text-neutral-200 border border-white/10 rounded">
                      {project.categoryLabel}
                    </span>
                    <div className="flex items-center space-x-1 sm:space-x-1.5 font-mono text-[9px] sm:text-[10px]">
                      <span className="px-1.5 sm:px-2 py-0.5 rounded bg-black/75 backdrop-blur-md border border-white/10 text-neutral-300">
                        {project.aspectRatio}
                      </span>
                      <span className="px-1.5 sm:px-2 py-0.5 rounded bg-black/75 backdrop-blur-md border border-white/10 text-neutral-300">
                        {project.duration}
                      </span>
                    </div>
                  </div>

                  {/* Play Button Overlay */}
                  <button
                    type="button"
                    onClick={() => onWatchVideo(project)}
                    className="absolute inset-0 m-auto w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/90 hover:bg-white text-black flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 transition-all duration-300 z-10 cursor-pointer"
                    aria-label={`Watch ${project.title}`}
                  >
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 ml-1 fill-current" viewBox="0 0 24 24">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  </button>

                  {/* Bottom Timecode HUD */}
                  <div className="absolute bottom-2.5 left-3 sm:bottom-3 sm:left-4 font-mono text-[9px] sm:text-[10px] text-neutral-300 tracking-wider z-10 pointer-events-none bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm">
                    {project.timecode}
                  </div>
                </div>

                {/* Card Meta & Details */}
                <div
                  className={`p-5 sm:p-6 md:p-8 flex flex-col justify-between bg-gradient-to-b from-[#111317] to-[#0c0d11] ${
                    isFeatured ? "w-full lg:w-5/12" : "flex-grow"
                  }`}
                >
                  <div>
                    {isFeatured && (
                      <span className="inline-block mb-2 sm:mb-3 px-2 sm:px-2.5 py-0.5 text-[9px] sm:text-[10px] font-mono uppercase tracking-widest bg-white/10 text-neutral-200 rounded">
                        ★ Featured Sequence
                      </span>
                    )}

                    <h3 className="text-lg sm:text-xl md:text-2xl font-serif text-white mb-2 group-hover:text-neutral-200 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-light text-neutral-400 leading-relaxed mb-4 sm:mb-6">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* Tool Badges */}
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-mono tracking-wider bg-white/5 border border-white/10 rounded-full text-neutral-300"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    {/* Cinema Watch Button */}
                    <button
                      type="button"
                      onClick={() => onWatchVideo(project)}
                      className="w-full py-2.5 sm:py-3 px-4 rounded bg-white/[0.04] hover:bg-white text-white hover:text-black border border-white/10 hover:border-white text-xs font-semibold uppercase tracking-[0.15em] sm:tracking-[0.2em] font-mono transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer shadow-md"
                    >
                      <span>Watch Sequence</span>
                      <svg
                        className="w-4 h-4 fill-current"
                        viewBox="0 0 24 24"
                      >
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
