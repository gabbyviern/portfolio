"use client";

import React from "react";

export function Skills() {
  return (
    <section id="skills" className="py-14 sm:py-20 md:py-32 bg-[#0e1014] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Left Column: Portrait & Credentials */}
          <div className="lg:col-span-5">
            <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden bg-[#090a0c] border border-white/10 shadow-2xl group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/graduation-portrait.webp"
                alt="Gabriel Viern M. Casiño - Graduation Portrait"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top filter grayscale contrast-110 group-hover:grayscale-0 transition-all duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090a0c] via-[#090a0c]/20 to-transparent" />

              {/* Credentials Overlay Badge */}
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6 p-3 sm:p-4 rounded bg-[#090a0c]/90 backdrop-blur-md border border-white/10">
                <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-emerald-400 uppercase block mb-1">
                  Verified Credentials
                </span>
                <h3 className="text-sm sm:text-base font-serif text-white">BS Computer Engineering</h3>
                <p className="text-[11px] sm:text-xs text-neutral-400 mt-0.5">
                  Univ. of Science and Technology of Southern Philippines (USTP)
                </p>
                <div className="inline-block mt-2 px-2 sm:px-2.5 py-0.5 text-[9px] sm:text-[10px] font-mono tracking-wider uppercase bg-white/10 text-neutral-200 rounded">
                  CSC Eligible (Civil Service Commission)
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Skills & Technical Background */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-6 sm:mb-10">
              <span className="text-xs uppercase tracking-[0.3em] font-mono text-neutral-400 block mb-2">
                Expertise
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif text-white tracking-tight mb-3 sm:mb-4">
                Tools &amp; Capabilities
              </h2>
              <p className="text-neutral-400 text-xs sm:text-sm md:text-base font-light leading-relaxed">
                Bridging engineering precision with creative visual storytelling. Proficient in industry-standard editing software, cutting-edge AI generation workflows, and computer systems support.
              </p>
            </div>

            {/* 4 Skill Categories Grid */}
            <div className="space-y-4 sm:space-y-6 mb-8 sm:mb-12">
              {/* Category 1: Video & Creative */}
              <div className="p-4 sm:p-5 rounded-lg bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5 sm:mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded bg-[#201c38] text-[#9999ff] font-bold text-xs flex items-center justify-center font-mono flex-shrink-0">
                      VC
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">Video &amp; Creative</h4>
                      <p className="text-xs text-neutral-400 font-light">
                        Premiere Pro, AI video prompt writing, Photoshop, audio syncing &amp; short-form content
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-emerald-400 font-medium self-start sm:self-auto flex-shrink-0">Core Focus</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {["Adobe Premiere Pro", "AI Video Editing & Prompting", "Photoshop", "Color Correction", "Audio Syncing", "Captioning & Subtitling", "Short-Form (Reels/TikTok)", "Layout & Print Design"].map((item) => (
                    <span key={item} className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/5 border border-white/5 text-neutral-300">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Category 2: Virtual Assistant & Admin */}
              <div className="p-4 sm:p-5 rounded-lg bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5 sm:mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded bg-[#1e293b] text-neutral-200 font-bold text-xs flex items-center justify-center font-mono flex-shrink-0">
                      VA
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">Virtual Assistant &amp; Admin</h4>
                      <p className="text-xs text-neutral-400 font-light">
                        Records management, office productivity, calendar scheduling &amp; report compilation
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-neutral-300 font-medium self-start sm:self-auto flex-shrink-0">Proficient</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {["Data Entry & Records", "MS Word, Excel & PowerPoint", "Email & Calendar Mgmt", "Google Workspace", "Research & Reports", "Time Management"].map((item) => (
                    <span key={item} className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/5 border border-white/5 text-neutral-300">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Category 3: Chat & Customer Support */}
              <div className="p-4 sm:p-5 rounded-lg bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5 sm:mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded bg-[#162740] text-[#31a8ff] font-bold text-xs flex items-center justify-center font-mono flex-shrink-0">
                      CS
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">Chat &amp; Customer Support</h4>
                      <p className="text-xs text-neutral-400 font-light">
                        Client communication, bilingual English &amp; Tagalog writing, ticketing &amp; tech assistance
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-neutral-300 font-medium self-start sm:self-auto flex-shrink-0">Experienced</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {["Customer Service", "Written Communication (EN/TL)", "Ticketing & Issue Logging", "Remote Troubleshooting", "Client Support"].map((item) => (
                    <span key={item} className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/5 border border-white/5 text-neutral-300">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Category 4: Technical & Engineering */}
              <div className="p-4 sm:p-5 rounded-lg bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5 sm:mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded bg-[#1b263b] text-[#38bdf8] font-bold text-xs flex items-center justify-center font-mono flex-shrink-0">
                      IT
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">Technical &amp; Engineering</h4>
                      <p className="text-xs text-neutral-400 font-light">
                        Hardware assembly, OS installation, system diagnostics &amp; rapid adoption of AI tools
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-neutral-300 font-medium self-start sm:self-auto flex-shrink-0">B.S. CpE</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {["Hardware Assembly & Maintenance", "OS Installation & Config", "Basic Programming", "Fast Adaptation to AI Tools", "Computer Diagnostics"].map((item) => (
                    <span key={item} className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/5 border border-white/5 text-neutral-300">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Technical Background */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 mb-3">
                Technical Background &amp; Engineering Disciplines
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-start space-x-2.5 p-3 rounded bg-white/[0.02] border border-white/5">
                  <span className="text-neutral-400 text-sm mt-0.5">⚙️</span>
                  <div>
                    <h5 className="text-xs font-semibold text-white">Hardware Troubleshooting</h5>
                    <p className="text-[11px] text-neutral-400">
                      Component diagnostics, maintenance &amp; repair
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-2.5 p-3 rounded bg-white/[0.02] border border-white/5">
                  <span className="text-neutral-400 text-sm mt-0.5">🛠️</span>
                  <div>
                    <h5 className="text-xs font-semibold text-white">IT &amp; Technical Support</h5>
                    <p className="text-[11px] text-neutral-400">
                      Assistant Computer Technician experience
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-2.5 p-3 rounded bg-white/[0.02] border border-white/5">
                  <span className="text-neutral-400 text-sm mt-0.5">📊</span>
                  <div>
                    <h5 className="text-xs font-semibold text-white">Data Management</h5>
                    <p className="text-[11px] text-neutral-400">
                      Structured organization, spreadsheets &amp; logging
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-2.5 p-3 rounded bg-white/[0.02] border border-white/5">
                  <span className="text-neutral-400 text-sm mt-0.5">💻</span>
                  <div>
                    <h5 className="text-xs font-semibold text-white">Basic Programming</h5>
                    <p className="text-[11px] text-neutral-400">
                      Algorithmic logic, scripting &amp; code analysis
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
