"use client";

import React from "react";
import { GitHubIcon, LinkedInIcon, FacebookIcon } from "./icons";
import { CONTACT_INFO } from "../portfolio-data";

export function Contact() {
  return (
    <section id="contact" className="py-14 sm:py-20 md:py-32 bg-[#090a0c] px-4 sm:px-6 border-t border-white/5 relative">
      <div className="max-w-4xl mx-auto text-center">
        {/* Availability Status Chip */}
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/20 text-emerald-400 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider mb-6 sm:mb-8 max-w-full">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
          <span className="truncate">{CONTACT_INFO.status}</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif text-white tracking-tight mb-4 sm:mb-6">
          Let&apos;s Work Together
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base md:text-lg font-light max-w-xl mx-auto mb-8 sm:mb-12 leading-relaxed px-2">
          Have an AI video editing project, short-form campaign, or creative collaboration in mind? Reach out and let&apos;s craft something cinematic.
        </p>

        {/* Contact Info Card */}
        <div className="bg-[#111317] border border-white/10 rounded-xl p-5 sm:p-8 md:p-12 max-w-2xl mx-auto shadow-2xl mb-8 sm:mb-12">
          <div className="flex flex-col items-center justify-center space-y-5 sm:space-y-6">
            <div className="w-full">
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-neutral-400 block mb-2">
                DIRECT INBOX // RESPONSE WITHIN 24 HOURS
              </span>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-base sm:text-xl md:text-2xl font-serif text-white hover:text-neutral-300 transition-colors break-all"
              >
                {CONTACT_INFO.email}
              </a>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs font-mono text-neutral-400">
                <span>Direct: {CONTACT_INFO.phone}</span>
                <span className="hidden sm:inline">&bull;</span>
                <span>{CONTACT_INFO.location}</span>
              </div>
            </div>

            <div className="pt-2 w-full max-w-md flex flex-col sm:flex-row items-center gap-3">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="w-full py-3.5 px-6 bg-white hover:bg-neutral-200 text-black font-semibold text-xs uppercase tracking-[0.15em] font-mono rounded text-center transition-all duration-300 shadow-lg shadow-white/5 hover:scale-[1.02]"
              >
                Send Me An Email
              </a>
              <a
                href="/assets/Gabriel_Casino_Resume.pdf"
                download="Gabriel_Casino_Resume.pdf"
                className="w-full py-3.5 px-6 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-white/40 text-neutral-200 hover:text-white font-mono text-xs uppercase tracking-[0.15em] rounded text-center transition-all duration-300"
              >
                Get Resume (PDF)
              </a>
            </div>
          </div>
        </div>

        {/* Social Media Connect Buttons */}
        <div>
          <span className="text-xs uppercase tracking-[0.25em] font-mono text-neutral-400 block mb-4 sm:mb-6">
            Connect On Social Platforms
          </span>
          <div className="flex items-center justify-center gap-2.5 sm:gap-4 flex-wrap">
            <a
              href={CONTACT_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full border border-white/10 hover:border-white/30 bg-white/[0.03] text-neutral-300 hover:text-white transition-all text-xs font-mono"
            >
              <GitHubIcon />
              <span>GitHub</span>
            </a>

            <a
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full border border-white/10 hover:border-white/30 bg-white/[0.03] text-neutral-300 hover:text-white transition-all text-xs font-mono"
            >
              <LinkedInIcon />
              <span>LinkedIn</span>
            </a>

            <a
              href={CONTACT_INFO.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full border border-white/10 hover:border-white/30 bg-white/[0.03] text-neutral-300 hover:text-white transition-all text-xs font-mono"
            >
              <FacebookIcon />
              <span>Facebook</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
