"use client";

import React from "react";
import { GitHubIcon, LinkedInIcon, FacebookIcon } from "./icons";

export function Footer() {
  return (
    <footer className="bg-[#050608] pt-12 sm:pt-16 pb-8 sm:pb-12 border-t border-white/10 text-neutral-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between pb-8 sm:pb-10 border-b border-white/10 gap-6 text-center md:text-left">
          <div>
            <a
              href="#hero"
              className="text-lg sm:text-xl font-serif tracking-wider text-white hover:text-neutral-300 transition-colors"
            >
              Gabriel Viern M. Casiño
            </a>
            <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] sm:tracking-[0.25em] text-neutral-400 mt-1">
              AI Video Editor &amp; Computer Engineer
            </p>
          </div>

          {/* Quick Jump Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-8 text-xs uppercase tracking-widest font-mono">
            <a href="#work" className="hover:text-white transition-colors">
              Work
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              Skills
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#resume" className="hover:text-white transition-colors">
              Resume
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center space-x-4">
            <a
              href="https://github.com/gabbyviern"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-white transition-colors p-1"
            >
              <GitHubIcon />
            </a>
            <a
              href="https://www.linkedin.com/in/gabriel-viern-casi%C3%B1o-29495a44b/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-white transition-colors p-1"
            >
              <LinkedInIcon />
            </a>
            <a
              href="https://www.facebook.com/sweggy.vierny"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-white transition-colors p-1"
            >
              <FacebookIcon />
            </a>
          </div>
        </div>

        {/* Copyright Notice */}
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 gap-3 sm:gap-4 text-center sm:text-left">
          <p>&copy; 2026 Gabriel Viern M. Casiño. All rights reserved.</p>
          <p className="font-mono text-[10px] sm:text-[11px] text-neutral-400">
            Crafted with precision &bull; Computer Engineer &amp; Video Editor
          </p>
        </div>
      </div>
    </footer>
  );
}
