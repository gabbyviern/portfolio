"use client";

import React from "react";
import { CONTACT_INFO } from "../portfolio-data";

export function Resume() {
  return (
    <section id="resume" className="py-14 sm:py-20 md:py-32 bg-[#0a0c0f] px-4 sm:px-6 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-16 border-b border-white/10 pb-6 sm:pb-8 gap-4 sm:gap-6">
          <div>
            <div className="flex items-center space-x-2 mb-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-neutral-400">
              <span className="text-white">TRACK 06</span>
              <span>//</span>
              <span>CURRICULUM VITAE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif text-white tracking-tight">
              Experience &amp; Credentials
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 font-light mt-1.5 sm:mt-2 max-w-xl">
              BS Computer Engineering Graduate &bull; Civil Service Examination Passer (Professional)
            </p>
          </div>

          {/* Download & View Resume Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            <a
              href="/assets/Gabriel_Casino_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-3 sm:py-2.5 rounded bg-white/5 hover:bg-white/10 border border-white/20 hover:border-white/40 text-neutral-200 hover:text-white text-xs font-mono uppercase tracking-[0.15em] transition-all flex items-center justify-center space-x-2"
            >
              <svg
                className="w-4 h-4 text-neutral-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <span>View PDF</span>
            </a>
            <a
              href="/assets/Gabriel_Casino_Resume.pdf"
              download="Gabriel_Casino_Resume.pdf"
              className="w-full sm:w-auto px-5 py-3 sm:py-2.5 rounded bg-white hover:bg-neutral-200 text-black text-xs font-mono font-semibold uppercase tracking-[0.15em] transition-all flex items-center justify-center space-x-2 shadow-lg shadow-white/5"
            >
              <svg
                className="w-4 h-4 text-black"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        {/* Profile Card Banner */}
        <div className="mb-8 sm:mb-12 p-5 sm:p-6 md:p-8 rounded-xl bg-[#111317] border border-white/10">
          <div className="flex items-center space-x-3 mb-2.5 sm:mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <h3 className="text-xs uppercase tracking-[0.25em] font-mono text-neutral-300">
              Professional Profile
            </h3>
          </div>
          <p className="text-sm md:text-base font-light text-neutral-300 leading-relaxed">
            Computer Engineering graduate and Civil Service Professional eligible with hands-on experience in video editing, graphic design, and technical support. Skilled in Adobe Premiere Pro and Photoshop with a growing focus on AI-assisted video creation. Fast learner, detail-oriented, and dependable in both independent and team settings.
          </p>
        </div>

        {/* Resume Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left Column: Work Experience & About Me (7 cols) */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="flex items-center space-x-3 mb-4 sm:mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <h3 className="text-xs uppercase tracking-[0.25em] font-mono text-neutral-300">
                Work Experience
              </h3>
            </div>

            {/* Experience Card 1 - Graphic Artist */}
            <div className="p-5 sm:p-6 md:p-8 rounded-xl bg-[#111317] border border-white/10 hover:border-white/20 transition-all">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 mb-2">
                <h4 className="text-lg md:text-xl font-serif text-white">
                  Graphic Artist
                </h4>
                <span className="font-mono text-xs text-neutral-400 bg-white/5 px-2.5 py-1 rounded border border-white/5 w-fit">
                  February 2025 &ndash; January 2026
                </span>
              </div>
              <p className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-3 sm:mb-4">
                ARV Sublimation and Printing Services
              </p>
              <ul className="space-y-2 sm:space-y-2.5 text-xs sm:text-sm font-light text-neutral-300">
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-400 font-mono text-xs mt-1">&bull;</span>
                  <span>Designed custom basketball jerseys and tarpaulin layouts based on client requirements using graphic design software.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-400 font-mono text-xs mt-1">&bull;</span>
                  <span>Communicated with clients to understand requirements and deliver output on deadline.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-400 font-mono text-xs mt-1">&bull;</span>
                  <span>Performed tarpaulin printing and prepared print-ready files for production.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-400 font-mono text-xs mt-1">&bull;</span>
                  <span>Provided technical support for computer hardware-related issues.</span>
                </li>
              </ul>
            </div>

            {/* Experience Card 2 - Assistant Computer Technician */}
            <div className="p-5 sm:p-6 md:p-8 rounded-xl bg-[#111317] border border-white/10 hover:border-white/20 transition-all">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 mb-2">
                <h4 className="text-lg md:text-xl font-serif text-white">
                  Assistant Computer Technician
                </h4>
                <span className="font-mono text-xs text-neutral-400 bg-white/5 px-2.5 py-1 rounded border border-white/5 w-fit">
                  May 2024 &ndash; December 2024
                </span>
              </div>
              <p className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-3 sm:mb-4">
                Mastertech Computer Trading &ndash; CDO
              </p>
              <ul className="space-y-2 sm:space-y-2.5 text-xs sm:text-sm font-light text-neutral-300">
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-400 font-mono text-xs mt-1">&bull;</span>
                  <span>Diagnosed and resolved hardware and software issues on desktops and laptops to minimize downtime.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-400 font-mono text-xs mt-1">&bull;</span>
                  <span>Assembled, cleaned, and maintained computer systems to ensure optimal performance and reliability.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-400 font-mono text-xs mt-1">&bull;</span>
                  <span>Installed, configured, and updated operating systems and software.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-400 font-mono text-xs mt-1">&bull;</span>
                  <span>Explained technical issues and solutions to customers in simple terms.</span>
                </li>
              </ul>
            </div>

            {/* About Me / Key Competencies */}
            <div className="p-5 sm:p-6 md:p-8 rounded-xl bg-[#111317] border border-white/10">
              <div className="flex items-center space-x-3 mb-3 sm:mb-4">
                <span className="w-2 h-2 rounded-full bg-white/60" />
                <h3 className="text-xs uppercase tracking-[0.25em] font-mono text-neutral-300">
                  Key Strengths &amp; Work Ethic
                </h3>
              </div>
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {[
                  "Strong Communication",
                  "Trustworthy",
                  "Highly Organized & Efficient",
                  "Strong Attention to Detail",
                  "Deadline-driven",
                  "Fast Learner & Adaptable",
                  "Works Well Under Pressure",
                  "Independent or Team Player",
                ].map((trait) => (
                  <span
                    key={trait}
                    className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-neutral-300 hover:border-white/30 transition-colors"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Education, Eligibility & Skills (5 cols) */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            {/* Eligibility Section */}
            <div>
              <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                <span className="w-2 h-2 rounded-full bg-white/60" />
                <h3 className="text-xs uppercase tracking-[0.25em] font-mono text-neutral-300">
                  Government Eligibility
                </h3>
              </div>

              <div className="p-5 sm:p-6 rounded-xl bg-[#111317] border border-white/10">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h4 className="text-sm sm:text-base font-serif text-white">
                    Civil Service Examination Passer
                  </h4>
                  <span className="px-2 py-0.5 text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded">
                    Passed
                  </span>
                </div>
                <p className="text-xs font-mono text-neutral-400 mb-1.5 sm:mb-2">
                  Examination Type: Professional
                </p>
                <p className="text-[11px] font-mono text-neutral-400">
                  Date of Examination: 08/09/2026
                </p>
              </div>
            </div>

            {/* Educational Attainment */}
            <div>
              <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                <span className="w-2 h-2 rounded-full bg-white/60" />
                <h3 className="text-xs uppercase tracking-[0.25em] font-mono text-neutral-300">
                  Educational Attainment
                </h3>
              </div>

              <div className="p-5 sm:p-6 rounded-xl bg-[#111317] border border-white/10 space-y-4 sm:space-y-5">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="text-sm sm:text-base font-serif text-white">
                      BS in Computer Engineering
                    </h4>
                    <span className="font-mono text-xs text-neutral-400">2025</span>
                  </div>
                  <p className="text-xs text-neutral-400">
                    University of Science and Technology of Southern Philippines (USTP)
                  </p>
                </div>

                <div className="pt-3 sm:pt-4 border-t border-white/5">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="text-sm font-serif text-white">
                      Secondary Education
                    </h4>
                    <span className="font-mono text-xs text-neutral-400">2019</span>
                  </div>
                  <p className="text-xs text-neutral-400">
                    St. Mary&apos;s Academy of Tagoloan
                  </p>
                </div>

                <div className="pt-3 sm:pt-4 border-t border-white/5">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="text-sm font-serif text-white">
                      Primary Education
                    </h4>
                    <span className="font-mono text-xs text-neutral-400">2013</span>
                  </div>
                  <p className="text-xs text-neutral-400">
                    Tagoloan Central School
                  </p>
                </div>
              </div>
            </div>

            {/* Skills Categorization Accordion / List */}
            <div className="p-5 sm:p-6 rounded-xl bg-[#111317] border border-white/10 space-y-4 sm:space-y-5">
              <div className="flex items-center space-x-3 mb-2">
                <span className="w-2 h-2 rounded-full bg-white/60" />
                <h3 className="text-xs uppercase tracking-[0.25em] font-mono text-neutral-300">
                  Skills Categorization
                </h3>
              </div>

              <div>
                <h5 className="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2">
                  Video &amp; Creative
                </h5>
                <ul className="text-xs text-neutral-300 space-y-1 font-light">
                  <li>&bull; Video Editing (Adobe Premiere Pro)</li>
                  <li>&bull; AI Video Editing &amp; Prompt Writing</li>
                  <li>&bull; Image Editing &amp; Retouching (Photoshop)</li>
                  <li>&bull; Color Correction &amp; Audio Syncing</li>
                  <li>&bull; Captioning &amp; Subtitling</li>
                  <li>&bull; Short-Form Content (Reels, TikTok, Shorts)</li>
                  <li>&bull; Layout &amp; Print Design</li>
                </ul>
              </div>

              <div className="pt-3 border-t border-white/5">
                <h5 className="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2">
                  Virtual Assistant &amp; Admin
                </h5>
                <ul className="text-xs text-neutral-300 space-y-1 font-light">
                  <li>&bull; Data Entry &amp; Records Management</li>
                  <li>&bull; Microsoft Word, Excel &amp; PowerPoint</li>
                  <li>&bull; Email &amp; Calendar Management</li>
                  <li>&bull; Google Drive &amp; Google Workspace</li>
                  <li>&bull; Research &amp; Report Compilation</li>
                  <li>&bull; Time Management &amp; Task Prioritization</li>
                </ul>
              </div>

              <div className="pt-3 border-t border-white/5">
                <h5 className="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2">
                  Chat &amp; Customer Support
                </h5>
                <ul className="text-xs text-neutral-300 space-y-1 font-light">
                  <li>&bull; Customer Service &amp; Client Communication</li>
                  <li>&bull; Written Communication (English &amp; Tagalog)</li>
                  <li>&bull; Ticketing &amp; Issue Documentation</li>
                  <li>&bull; Remote Troubleshooting &amp; Tech Support</li>
                </ul>
              </div>

              <div className="pt-3 border-t border-white/5">
                <h5 className="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2">
                  Technical &amp; Languages
                </h5>
                <ul className="text-xs text-neutral-300 space-y-1 font-light">
                  <li>&bull; Hardware Assembly &amp; Maintenance</li>
                  <li>&bull; OS Installation &amp; Configuration</li>
                  <li>&bull; Basic Programming</li>
                  <li>&bull; Fast Adaptation to New Software &amp; AI Tools</li>
                  <li>&bull; Languages: English, Tagalog</li>
                </ul>
              </div>
            </div>

            {/* Contact Details from Resume */}
            <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/10 text-xs font-mono text-neutral-400 space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-neutral-400">Location:</span>
                <span className="text-neutral-300">{CONTACT_INFO.location}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-neutral-400">Contact No:</span>
                <span className="text-neutral-300">{CONTACT_INFO.phone}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-neutral-400">Email:</span>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-neutral-300 hover:text-white transition-colors break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
